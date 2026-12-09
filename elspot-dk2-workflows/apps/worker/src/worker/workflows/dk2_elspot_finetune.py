"""Fine-tune Timestral-28M on one year of DK2 day-ahead prices with the current 13-row covariates.

Two variants per execution (`variant` input):

- ``noridge``: app-faithful neighbour masking — DE/SE3 day-ahead rows are NaN beyond ~+36 h
  past the origin (that is all that is published), no fill.
- ``ridge``: the shipped app configuration — DE/SE3 beyond the published window are filled with a
  walk-forward ridge (38 features: intercept + 24 hour-of-day + 7 weekday dummies + 6 N-Germany
  weather features), trained per origin on published hours only.

Recipe (per elspot-dk2/README.md "Fine-tuning"): AdamW lr 1e-5, batch of 4 origins, horizon 48 h,
pinball loss over the 21 quantiles, grad clip 1.0, trailing one-year window, origins every 2 days,
strict temporal train/val/test split (70/15/15). After training, the raw zero-shot 28M, the shipped
fine-tuned ft1k 28M (ONNX parts) and the newly fine-tuned checkpoint are all scored on the same
held-out test origins (H=168, 13 covariate rows) and the metrics are returned for comparison.
"""

from __future__ import annotations

import json
import math
import os
import subprocess
import sys
import time
from datetime import datetime, timedelta, timezone

import pydantic

import mistralai.workflows as workflows

ENERGINET_DAY_AHEAD_URL = "https://api.energidataservice.dk/dataset/DayAheadPrices"
NORDPOOL_URL = "https://dataportal-api.nordpoolgroup.com/api/DayAheadPrices"
ENERGY_CHARTS_URL = "https://api.energy-charts.info/price"
EUR_DKK = 7.6002  # median overlap FX, same as the ft1k recipe (elspot-dk2/README.md)
EC_BZN = {"DK2": "DK2", "DE": "DE-LU", "SE3": "SE3"}
OPEN_METEO_ARCHIVE_URL = "https://archive-api.open-meteo.com/v1/archive"
OPEN_METEO_FORECAST_URL = "https://api.open-meteo.com/v1/forecast"
PRICE_AREAS = ("DK2", "DE", "SE3")
TARGET_AREA = "DK2"
DK_WX_LAT, DK_WX_LON = 55.6761, 12.5683  # Zealand (DK2), same point as the app
DK_WX_VARS = ("wind_speed_10m", "temperature_2m", "shortwave_radiation")
DE_WX_POINTS = ((54.79789, 9.445545), (54.024605, 10.465116), (53.60281, 10.0))  # Flensburg / Fehmarn / Hamburg
DE_WX_VARS = ("wind_speed_100m", "wind_speed_10m", "shortwave_radiation", "temperature_2m", "cloud_cover", "surface_pressure")
FT1K_PART_URLS = [
    f"https://raw.githubusercontent.com/elpollodiablo2nd/el-forecast/vibe/elspot-fdroid-5fdea7/models/timestral-28m.part{i}"
    for i in range(4)
]
# Raw mistralai/Timestral-28M checkpoint, committed as byte parts (the managed worker's HF CDN
# egress is too slow for a cold 113 MB download); reassembled locally at run time.
RAW_MODEL_DIR = "/tmp/timestral-28m-raw"
RAW_PART_URLS = [
    "https://raw.githubusercontent.com/elpollodiablo2nd/test/vibe/dk2-elspot-finetune-91a288"
    f"/elspot-dk2-workflows/models/timestral-28m-raw.part{s}"
    for s in ("aa", "ab", "ac", "ad")
]
RAW_CONFIG_URL = (
    "https://raw.githubusercontent.com/elpollodiablo2nd/test/vibe/dk2-elspot-finetune-91a288"
    "/elspot-dk2-workflows/models/timestral-28m-raw.config.json"
)

CTX = 768  # ONNX context (24 patches of 32)
TRAIN_H = 48  # training horizon (recipe)
EVAL_H = 168  # app horizon (7 days)
N_COV = 13  # [wind, temp, solar, DE, SE3, de_windpw, de_wind10, de_solar, de_temp, de_cloud, de_pres, enc_hour, enc_weekday]
PUBLISHED_H = 36  # neighbour day-ahead is published only to ~+36h past the origin
FT1K_ONNX_PATH = "/tmp/timestral-28m.ft1k.onnx"
HOUR = timedelta(hours=1)


def hour_key(dt: datetime) -> str:
    return dt.strftime("%Y-%m-%dT%H:00")


def parse_hour(value: str) -> datetime:
    return datetime.fromisoformat(value).replace(tzinfo=timezone.utc)


def wind_power_proxy(w100: float) -> float:
    if not math.isfinite(w100):
        return float("nan")
    v = max(0.0, min(w100, 25.0) - 3.0)
    return v * v * v / (22.0**3)


class FinetuneInput(pydantic.BaseModel):
    steps: int = 800
    window_days: int = 365  # one year back
    variant: str = "noridge"  # "noridge" | "ridge"
    seed: int = 17
    lr: float = 1e-5
    batch_size: int = 4
    train_frac: float = 0.70
    val_frac: float = 0.15  # remainder is the held-out test slice
    origin_step_days: int = 2
    eval_step_days: int = 7
    bench: bool = False  # time one inference + one training step and return
    save_dir: str | None = None  # if set, dump the fine-tuned state_dict and per-origin predictions (npz)


class FinetuneData(pydantic.BaseModel):
    prices: dict[str, dict[str, float]]  # area -> UTC hour key -> DKK/MWh
    dk_weather: dict[str, list[float | None]]  # UTC hour key -> [wind10, temp, solar]; None = missing (NaN breaks JSON)
    de_weather: dict[str, list[float | None]]  # UTC hour key -> [w100, w10, solar, temp, cloud, pres]
    fetched_at: str


class ModelMetrics(pydantic.BaseModel):
    mae_pct_by_day: dict[str, float]  # day 1..7 -> MAE as % of that day's mean actual
    overall_mae_pct: float
    pinball: float  # mean pinball over the 21 quantiles, DKK/MWh
    q10_q90_coverage: float
    n_origins: int


class FinetuneResult(pydantic.BaseModel):
    variant: str
    window_days: int
    steps: int
    split: dict[str, int]
    train_log: list[dict[str, float]]
    val_pinball: dict[str, float]
    models: dict[str, ModelMetrics]
    note: str


async def _energinet_chunk(chunk: datetime, chunk_end: datetime) -> list[dict]:
    """One DayAheadPrices request with Retry-After-aware backoff on 429/5xx (Energinet rate-limits)."""
    import asyncio
    import random

    import httpx

    params = {
        "filter": json.dumps({"PriceArea": list(PRICE_AREAS)}),
        "start": chunk.strftime("%Y-%m-%dT%H:%M"),
        "end": chunk_end.strftime("%Y-%m-%dT%H:%M"),
        "sort": "TimeUTC asc",
        "limit": 60_000,
    }
    async with httpx.AsyncClient(timeout=90.0) as client:
        for attempt in range(6):
            try:
                resp = await client.get(ENERGINET_DAY_AHEAD_URL, params=params)
                if resp.status_code == 429 or resp.status_code >= 500:
                    retry_after = min(60.0, float(resp.headers.get("Retry-After", 5 * (attempt + 1))))
                    await asyncio.sleep(retry_after + random.uniform(0, 3))
                    continue
                resp.raise_for_status()
                return resp.json().get("records", [])
            except httpx.HTTPStatusError:
                if attempt == 5:
                    raise
                await asyncio.sleep(5 * (attempt + 1) + random.uniform(0, 3))
    return []


async def _nordpool_day(day: datetime) -> list[dict]:
    """Fallback source: Nord Pool data-portal day-ahead API (per delivery day, DKK)."""
    from zoneinfo import ZoneInfo

    import httpx

    cet_day = day.astimezone(ZoneInfo("Europe/Copenhagen")).strftime("%Y-%m-%d")
    params = {
        "date": cet_day,
        "market": "DayAhead",
        "deliveryArea": "DK1,DK2,DE-LU,SE3",
        "currency": "DKK",
    }
    try:
        async with httpx.AsyncClient(timeout=60.0) as client:
            resp = await client.get(NORDPOOL_URL, params=params)
        if resp.status_code != 200:
            return []
        out = []
        for entry in resp.json().get("multiAreaEntries", []):
            start = entry.get("deliveryStart")
            for area, value in (entry.get("entryPerArea") or {}).items():
                key = {"DE-LU": "DE"}.get(area, area)
                if key in PRICE_AREAS and start and value is not None:
                    out.append({"TimeUTC": start, "DayAheadPriceDKK": value, "PriceArea": key})
        return out
    except httpx.HTTPError:
        return []


async def _energycharts_chunk(client, chunk: datetime, chunk_end: datetime) -> list[dict]:
    """energy-charts.info price API (EUR/MWh, keyless) for long windows; covers 2023-07 -> now.
    Same source the ft1k recipe used; EUR -> DKK at the median overlap FX."""
    out: list[dict] = []
    for area, bzn in EC_BZN.items():
        resp = await client.get(ENERGY_CHARTS_URL, params={
            "bzn": bzn, "start": chunk.date().isoformat(), "end": chunk_end.date().isoformat(),
        })
        if resp.status_code != 200:
            continue
        data = resp.json()
        for t, p in zip(data.get("unix_seconds") or [], data.get("price") or []):
            if p is None:
                continue
            out.append({
                "TimeUTC": datetime.fromtimestamp(t, timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
                "DayAheadPriceDKK": round(float(p) * EUR_DKK, 4),
                "PriceArea": area,
            })
    return out


@workflows.activity(
    name="fetch-finetune-data",
    start_to_close_timeout=timedelta(minutes=8),
    retry_policy_max_attempts=2,
)
async def fetch_finetune_data(window_days: int) -> FinetuneData:
    import asyncio

    import httpx
    import numpy as np

    now = datetime.now(timezone.utc)
    start = now - timedelta(days=window_days + 45)  # room for the 768 h context before the first origin
    buckets: dict[str, dict[str, list[float]]] = {a: {} for a in PRICE_AREAS}
    use_ec = window_days > 400  # Energinet/Nord Pool history is shallow; energy-charts covers 2023-07 -> now
    if use_ec:
        # one request per area for the whole window (chunked calls get rate-limited)
        async with httpx.AsyncClient(timeout=120.0) as client:
            records = await _energycharts_chunk(client, start, now + timedelta(days=2))
        for rec in records:
            area = rec.get("PriceArea")
            raw, price = rec.get("TimeUTC"), rec.get("DayAheadPriceDKK")
            if area in buckets and raw and price is not None:
                hour = parse_hour(str(raw)).replace(minute=0, second=0, microsecond=0)
                buckets[area].setdefault(hour_key(hour), []).append(float(price))
    else:
        async with httpx.AsyncClient(timeout=90.0) as client:
            chunk = start
            energinet_ok = True
            while chunk < now + timedelta(days=2):
                chunk_end = min(chunk + timedelta(days=60), now + timedelta(days=2))
                records: list[dict] = []
                if energinet_ok:
                    records = await _energinet_chunk(chunk, chunk_end)
                    if not records and chunk_end > chunk:
                        energinet_ok = False  # rate-limited or empty: fall back to Nord Pool per day
                if not records:
                    day = chunk
                    while day < chunk_end:
                        records.extend(await _nordpool_day(day))
                        day += timedelta(days=1)
                        await asyncio.sleep(0.3)
                for rec in records:
                    area = rec.get("PriceArea")
                    raw, price = rec.get("TimeUTC"), rec.get("DayAheadPriceDKK")
                    if area in buckets and raw and price is not None:
                        hour = parse_hour(str(raw)).replace(minute=0, second=0, microsecond=0)
                        buckets[area].setdefault(hour_key(hour), []).append(float(price))
                chunk = chunk_end
    prices = {
        area: {h: round(sum(v) / len(v), 4) for h, v in sorted(hours.items())}
        for area, hours in buckets.items()
    }
    min_hours = int((window_days + 30) * 24 * (0.85 if use_ec else 1.0))
    if len(prices[TARGET_AREA]) < min_hours:
        raise RuntimeError(f"price source returned only {len(prices[TARGET_AREA])} hourly {TARGET_AREA} prices")

    def parse_hourly(payload: dict, variables: tuple[str, ...]) -> dict[str, list[float | None]]:
        hourly = payload.get("hourly", {})
        times = hourly.get("time", [])
        cols = [hourly.get(v, []) for v in variables]
        out: dict[str, list[float | None]] = {}
        for i, raw in enumerate(times):
            hour = parse_hour(str(raw)).strftime("%Y-%m-%dT%H:00")
            out[hour] = [
                round(float(c[i]), 4) if i < len(c) and c[i] is not None else None
                for c in cols
            ]
        return out

    def merge_multi(payloads: list[dict], variables: tuple[str, ...]) -> dict[str, list[float | None]]:
        # Open-Meteo returns one value per point; average the points like the app's parseMulti.
        merged: dict[str, list[list[float | None]]] = {}
        for payload in payloads:
            for hour, vals in parse_hourly(payload, variables).items():
                merged.setdefault(hour, []).append(vals)
        out: dict[str, list[float | None]] = {}
        for h, vals in merged.items():
            row: list[float | None] = []
            for i in range(len(variables)):
                nums = [v[i] for v in vals if v[i] is not None]
                row.append(round(float(np.mean(nums)), 4) if nums else None)
            out[h] = row
        return out

    archive_start = (now - timedelta(days=window_days + 45)).date().isoformat()
    archive_end = now.date().isoformat()
    async with httpx.AsyncClient(timeout=90.0) as client:
        dk_archive = await client.get(OPEN_METEO_ARCHIVE_URL, params={
            "latitude": DK_WX_LAT, "longitude": DK_WX_LON, "timezone": "UTC",
            "hourly": ",".join(DK_WX_VARS), "start_date": archive_start, "end_date": archive_end,
        })
        dk_archive.raise_for_status()
        dk_forecast = await client.get(OPEN_METEO_FORECAST_URL, params={
            "latitude": DK_WX_LAT, "longitude": DK_WX_LON, "timezone": "UTC",
            "hourly": ",".join(DK_WX_VARS), "forecast_days": 16,
        })
        dk_forecast.raise_for_status()
        de_archives, de_forecasts = [], []
        for lat, lon in DE_WX_POINTS:
            a = await client.get(OPEN_METEO_ARCHIVE_URL, params={
                "latitude": lat, "longitude": lon, "timezone": "UTC",
                "hourly": ",".join(DE_WX_VARS), "start_date": archive_start, "end_date": archive_end,
            })
            a.raise_for_status()
            de_archives.append(a.json())
            f = await client.get(OPEN_METEO_FORECAST_URL, params={
                "latitude": lat, "longitude": lon, "timezone": "UTC",
                "hourly": ",".join(DE_WX_VARS), "forecast_days": 16,
            })
            f.raise_for_status()
            de_forecasts.append(f.json())
    dk_weather = parse_hourly(dk_archive.json(), DK_WX_VARS)
    dk_weather.update(parse_hourly(dk_forecast.json(), DK_WX_VARS))  # forecast wins on overlap
    de_weather = merge_multi(de_archives, DE_WX_VARS)
    de_weather.update(merge_multi(de_forecasts, DE_WX_VARS))
    return FinetuneData(
        prices=prices,
        dk_weather=dk_weather,
        de_weather=de_weather,
        fetched_at=now.isoformat(),
    )


class _Series:
    """Aligned hourly index over the DK2 target plus all covariate sources."""

    def __init__(self, data: FinetuneData):
        import numpy as np

        target = data.prices[TARGET_AREA]
        first = min(parse_hour(k) for k in target)
        last = max(parse_hour(k) for k in target)
        self.hours = [first + i * HOUR for i in range(int((last - first) / HOUR) + 1)]
        self.dk2 = np.array([target.get(hour_key(h), float("nan")) for h in self.hours], dtype=np.float64)
        self.de = np.array([data.prices["DE"].get(hour_key(h), float("nan")) for h in self.hours], dtype=np.float64)
        self.se3 = np.array([data.prices["SE3"].get(hour_key(h), float("nan")) for h in self.hours], dtype=np.float64)
        def _nan(v: float | None) -> float:
            return float("nan") if v is None else float(v)

        self.dk_wx = [
            [ _nan(v) for v in w ] if (w := data.dk_weather.get(hour_key(h))) is not None else None
            for h in self.hours
        ]
        self.de_wx = [
            [ _nan(v) for v in w ] if (w := data.de_weather.get(hour_key(h))) is not None else None
            for h in self.hours
        ]
        finite = np.isfinite(self.dk2)
        self.last_actual = int(np.nonzero(finite)[0][-1]) if finite.any() else len(self.hours) - 1

    def de_features(self, i: int) -> list[float] | None:
        w = self.de_wx[i]
        if w is None:
            return None
        row = [wind_power_proxy(w[0]), w[1], w[2], w[3], w[4], w[5]]
        return row if all(math.isfinite(v) for v in row) else None


def _cal_row(series: _Series, i: int) -> list[float]:
    h = series.hours[i]
    return (
        [1.0]
        + [1.0 if h.hour == k else 0.0 for k in range(24)]
        + [1.0 if h.weekday() == k else 0.0 for k in range(7)]  # Monday=0, like the app's weekdayMon0
    )


def _ridge_fit_predict(series: _Series, values: np.ndarray, origin: int, future_idx: list[int]) -> dict[int, float]:
    """Walk-forward ridge on published hours only (t <= origin), 38 features like the app."""
    import numpy as np

    rows, ys = [], []
    for i in range(origin + 1):
        if not np.isfinite(values[i]):
            continue
        feats = series.de_features(i)
        if feats is None:
            continue
        rows.append(_cal_row(series, i) + feats)
        ys.append(values[i])
    if len(rows) < 60:
        return {}
    X = np.asarray(rows, dtype=np.float64)
    y = np.asarray(ys, dtype=np.float64)
    mu = X[:, 1:].mean(axis=0)
    sd = X[:, 1:].std(axis=0)
    sd[sd <= 0] = 1.0
    Xs = np.concatenate([X[:, :1], (X[:, 1:] - mu) / sd], axis=1)
    A = Xs.T @ Xs
    A[np.diag_indices_from(A)] += 1e-6 * len(rows)
    beta = np.linalg.solve(A, Xs.T @ y)
    out: dict[int, float] = {}
    for i in future_idx:
        feats = series.de_features(i)
        if feats is None:
            continue
        xs = np.concatenate([[1.0], (np.asarray(_cal_row(series, i) + feats)[1:] - mu) / sd])
        out[i] = float(xs @ beta)
    return out


def build_known_covariates(series: _Series, origin: int, horizon: int, use_ridge: bool) -> np.ndarray:
    """The 13 ONNX covariate rows over CTX + horizon, app-faithful (buildOnnxInputs)."""
    import numpy as np

    from timestral.covariate_encoding import target_encode

    L = CTX + horizon
    start = origin - CTX + 1
    idx = list(range(start, start + L))
    pub_limit = origin + PUBLISHED_H
    known = np.full((N_COV, L), np.nan, dtype=np.float64)
    hour_codes = np.full(L, np.nan)
    week_codes = np.full(L, np.nan)
    for j, i in enumerate(idx):
        h = series.hours[i]
        hour_codes[j] = h.hour
        week_codes[j] = h.weekday()  # Monday=0
        w = series.dk_wx[i]
        if w is not None:
            known[0, j], known[1, j], known[2, j] = w[0], w[1], w[2]
        if i <= pub_limit:
            if np.isfinite(series.de[i]):
                known[3, j] = series.de[i]
            if np.isfinite(series.se3[i]):
                known[4, j] = series.se3[i]
        feats = series.de_features(i)
        if feats is not None:
            known[5, j] = feats[0]
            known[6:11, j] = feats[1:6]
    if use_ridge:
        future_idx = idx[CTX:]
        fill_de = _ridge_fit_predict(series, series.de, origin, future_idx)
        fill_se3 = _ridge_fit_predict(series, series.se3, origin, future_idx)
        for j, i in enumerate(future_idx, start=CTX):
            if not np.isfinite(known[3, j]) and i in fill_de:
                known[3, j] = fill_de[i]
            if not np.isfinite(known[4, j]) and i in fill_se3:
                known[4, j] = fill_se3[i]
    target_ctx = series.dk2[start : origin + 1].copy()
    enc_hour_past, enc_hour_fut = target_encode(target_ctx, hour_codes[:CTX], hour_codes[CTX:])
    enc_week_past, enc_week_fut = target_encode(target_ctx, week_codes[:CTX], week_codes[CTX:])
    known[11, :CTX], known[11, CTX:] = enc_hour_past, enc_hour_fut
    known[12, :CTX], known[12, CTX:] = enc_week_past, enc_week_fut
    return known


def build_origin_batch(series: _Series, origins: list[int], horizon: int, use_ridge: bool):
    import numpy as np
    import torch

    ctx = np.full((len(origins), 1, CTX), np.nan, dtype=np.float32)
    known = np.full((len(origins), N_COV, CTX + horizon), np.nan, dtype=np.float32)
    for b, o in enumerate(origins):
        ctx[b, 0] = series.dk2[o - CTX + 1 : o + 1]
        known[b] = build_known_covariates(series, o, horizon, use_ridge)
    y = np.stack([series.dk2[o + 1 : o + 1 + horizon] for o in origins]).astype(np.float32)[:, None, :]
    return torch.as_tensor(ctx), torch.as_tensor(known), torch.as_tensor(y)


async def _ensure_raw_model() -> str:
    """Download the raw 28M checkpoint parts from GitHub (fast CDN) and reassemble them."""
    import os

    import httpx

    os.makedirs(RAW_MODEL_DIR, exist_ok=True)
    weights = os.path.join(RAW_MODEL_DIR, "model.safetensors")
    config = os.path.join(RAW_MODEL_DIR, "config.json")
    if not (os.path.exists(weights) and os.path.exists(config)):
        async with httpx.AsyncClient(timeout=600.0, follow_redirects=True) as client:
            blob = b""
            for url in RAW_PART_URLS:
                r = await client.get(url)
                r.raise_for_status()
                blob += r.content
            with open(weights, "wb") as f:
                f.write(blob)
            r = await client.get(RAW_CONFIG_URL)
            r.raise_for_status()
            with open(config, "wb") as f:
                f.write(r.content)
    return RAW_MODEL_DIR


def train_forward(forecaster, context, known, horizon):
    """Single DHF block forward (grad-enabled): (B,1,CTX) + (B,13,CTX+H) -> (B,1,H,Q)."""
    import math as _math

    import torch

    model = forecaster.model
    inputs, mask = forecaster._as_context(context, None)
    rows, rmask, role_ids, kf, kfm, n_tgt = forecaster._assemble_rows(inputs, mask, horizon, None, known)
    b, v, t = rows.shape
    r = b * v
    group_ids = torch.arange(b, device=rows.device).repeat_interleave(v)
    patches = _math.ceil(horizon / forecaster.patch_size)
    q = model.predict_block(rows.reshape(r, t), rmask.reshape(r, t), group_ids, patches, role_ids, kf, kfm)
    q = forecaster._refine_block(q, rows.reshape(r, t), rmask.reshape(r, t), role_ids == 0)
    return q[:, :horizon].reshape(b, v, horizon, -1)[:, :n_tgt]


def pinball_loss(quantiles, y, levels):
    import torch

    q = torch.as_tensor(levels, dtype=quantiles.dtype, device=quantiles.device)
    diff = y.unsqueeze(-1) - quantiles
    return torch.mean(torch.maximum(q * diff, (q - 1.0) * diff))


def _eval_torch(forecaster, series: _Series, origins: list[int], use_ridge: bool) -> list:
    import numpy as np
    import torch

    preds = []
    with torch.inference_mode():
        for o in origins:
            ctx = series.dk2[o - CTX + 1 : o + 1].astype(np.float32)[None, None, :]
            known = build_known_covariates(series, o, EVAL_H, use_ridge).astype(np.float32)[None, :, :]
            fc = forecaster.forecast(
                ctx, prediction_length=EVAL_H, known_covariates=known,
                symmetric_averaging=True, clip_nonnegative=False,
            )
            preds.append(np.asarray(fc.quantiles)[0, 0].astype(np.float64))  # (H, Q)
    return preds


async def _eval_ft1k_onnx(series: _Series, origins: list[int], use_ridge: bool) -> list:
    import httpx
    import numpy as np
    import onnxruntime as ort

    if not os.path.exists(FT1K_ONNX_PATH):
        blob = b""
        async with httpx.AsyncClient(timeout=300.0) as client:
            for url in FT1K_PART_URLS:
                r = await client.get(url)
                r.raise_for_status()
                blob += r.content
        with open(FT1K_ONNX_PATH, "wb") as f:
            f.write(blob)
    sess = ort.InferenceSession(FT1K_ONNX_PATH, providers=["CPUExecutionProvider"])
    preds = []
    for o in origins:
        ctx = series.dk2[o - CTX + 1 : o + 1].astype(np.float32)[None, None, :]
        known = build_known_covariates(series, o, EVAL_H, use_ridge).astype(np.float32)[None, :, :]
        out = sess.run(["quantiles"], {"context": ctx, "known_covariates": known})[0]
        preds.append(np.asarray(out)[0, 0].astype(np.float64))
    return preds


def _metrics(preds: list, series: _Series, origins: list[int], levels: tuple[float, ...]) -> ModelMetrics:
    import numpy as np

    day_err = [0.0] * 7
    day_act = [0.0] * 7
    tot_err = tot_act = 0.0
    pin = 0.0
    cov = 0
    n = 0
    levels_arr = np.asarray(levels)
    q10_i = int(np.argmin(np.abs(levels_arr - 0.1)))
    q90_i = int(np.argmin(np.abs(levels_arr - 0.9)))
    med_i = int(np.argmin(np.abs(levels_arr - 0.5)))
    for pred, o in zip(preds, origins):
        actual = series.dk2[o + 1 : o + 1 + EVAL_H]
        med = pred[:, med_i]
        err = np.abs(med - actual)
        for h in range(EVAL_H):
            d = min(h // 24, 6)
            day_err[d] += err[h]
            day_act[d] += actual[h]
            tot_err += err[h]
            tot_act += actual[h]
        diff = actual[:, None] - pred  # (H, Q)
        pin += float(np.maximum(levels_arr * diff, (levels_arr - 1.0) * diff).mean())
        cov += int(((actual >= pred[:, q10_i]) & (actual <= pred[:, q90_i])).sum())
        n += EVAL_H
    return ModelMetrics(
        mae_pct_by_day={
            str(d + 1): round(100.0 * day_err[d] / day_act[d], 3) if day_act[d] > 0 else 0.0 for d in range(7)
        },
        overall_mae_pct=round(100.0 * tot_err / tot_act, 3) if tot_act > 0 else 0.0,
        pinball=round(pin / max(1, len(origins)), 4),
        q10_q90_coverage=round(cov / n, 4) if n else 0.0,
        n_origins=len(origins),
    )


@workflows.activity(
    name="finetune-and-eval",
    start_to_close_timeout=timedelta(minutes=50),
    retry_policy_max_attempts=1,
)
async def finetune_and_eval(data: FinetuneData, inp: FinetuneInput) -> FinetuneResult:
    import numpy as np
    import torch

    torch.manual_seed(inp.seed)
    np.random.seed(inp.seed)
    torch.set_num_threads(int(os.environ.get("FINETUNE_THREADS", min(4, os.cpu_count() or 1))))
    import structlog

    logger = structlog.get_logger("dk2-elspot-finetune")
    from timestral import TimestralForecaster

    if inp.variant not in ("noridge", "ridge"):
        raise ValueError("variant must be 'noridge' or 'ridge'")
    use_ridge = inp.variant == "ridge"
    series = _Series(data)
    logger.info("data ready", hours=len(series.hours), last_actual=series.last_actual)
    min_origin = CTX  # need a full context
    max_origin = series.last_actual - TRAIN_H
    all_origins = list(range(min_origin, max_origin + 1, 24 * inp.origin_step_days))
    n_train = int(len(all_origins) * inp.train_frac)
    n_val = int(len(all_origins) * inp.val_frac)
    train_origins = all_origins[:n_train]
    val_origins = all_origins[n_train : n_train + n_val]
    test_pool = [o for o in all_origins[n_train + n_val :] if o + EVAL_H <= series.last_actual]
    stride = max(1, inp.eval_step_days // inp.origin_step_days)
    test_origins = test_pool[::stride]

    raw_dir = await _ensure_raw_model()
    forecaster = TimestralForecaster.from_pretrained(raw_dir, device="cpu", max_context=CTX)
    levels = tuple(forecaster.quantile_levels)
    model = forecaster.model

    ctx_tr, known_tr, y_tr = build_origin_batch(series, train_origins, TRAIN_H, use_ridge)
    opt = torch.optim.AdamW(model.parameters(), lr=inp.lr)
    from safetensors.torch import save_file as _save_file

    raw_ckpt = f"/tmp/finetune-raw-{inp.variant}.safetensors"
    _save_file(model.state_dict(), raw_ckpt)  # pristine weights, reloaded for raw eval to bound memory
    if inp.bench:
        torch.set_num_threads(1)
        os.environ["OMP_WAIT_POLICY"] = "PASSIVE"
        t = time.time()
        with torch.inference_mode():
            forecaster.forecast(
                ctx_tr[:1].numpy(), prediction_length=24,
                known_covariates=known_tr[:1, :, : CTX + 24].numpy(),
                symmetric_averaging=True, clip_nonnegative=False,
            )
        t_fc24 = time.time() - t
        t = time.time()
        q = train_forward(forecaster, ctx_tr[:1], known_tr[:1], TRAIN_H)
        loss = pinball_loss(q, y_tr[:1], levels)
        opt.zero_grad()
        loss.backward()
        opt.step()
        t_step_b1 = time.time() - t
        t = time.time()
        q = train_forward(forecaster, ctx_tr[:4], known_tr[:4], TRAIN_H)
        loss = pinball_loss(q, y_tr[:4], levels)
        opt.zero_grad()
        loss.backward()
        opt.step()
        t_step_b4 = time.time() - t
        logger.info("bench done", fc24_s=round(t_fc24, 1), step_b1_s=round(t_step_b1, 1), step_b4_s=round(t_step_b4, 1))
        return FinetuneResult(
            variant=inp.variant, window_days=inp.window_days, steps=inp.steps,
            split={"train": len(train_origins), "val": len(val_origins), "test": len(test_origins)},
            train_log=[], val_pinball={},
            models={},
            note=(f"bench: forecast_h24={t_fc24:.1f}s train_step_b1={t_step_b1:.1f}s "
                  f"train_step_b4={t_step_b4:.1f}s threads={torch.get_num_threads()}"),
        )
    train_log: list[dict[str, float]] = []
    t0 = time.time()
    logger.info("training start", steps=inp.steps, train_origins=len(train_origins), threads=torch.get_num_threads())
    model.train()
    order = torch.randperm(len(train_origins)).repeat(math.ceil(inp.steps * inp.batch_size / max(1, len(train_origins))) + 1)
    for step_i in range(1, inp.steps + 1):
        idx = order[(step_i - 1) * inp.batch_size : step_i * inp.batch_size]
        q = train_forward(forecaster, ctx_tr[idx], known_tr[idx], TRAIN_H)
        loss = pinball_loss(q, y_tr[idx], levels)
        opt.zero_grad()
        loss.backward()
        torch.nn.utils.clip_grad_norm_(model.parameters(), 1.0)
        opt.step()
        if step_i % 50 == 0 or step_i <= 10:
            train_log.append({"step": step_i, "loss": round(float(loss), 4), "sec": round(time.time() - t0, 1)})
            logger.info("train step", step=step_i, loss=round(float(loss), 4), sec=round(time.time() - t0, 1))
    val_ctx, val_known, val_y = build_origin_batch(series, val_origins[:4], TRAIN_H, use_ridge)  # small batch: bounds activation memory
    with torch.no_grad():
        vq = train_forward(forecaster, val_ctx, val_known, TRAIN_H)
        val_pin = float(pinball_loss(vq, val_y, levels))
    logger.info("training done", sec=round(time.time() - t0, 1), val_pinball=round(val_pin, 4))
    model.eval()
    del opt, ctx_tr, known_tr, y_tr, val_ctx, val_known, val_y  # free optimizer + batch tensors before eval
    import gc

    gc.collect()

    from safetensors.torch import load_file as _load_file

    eval_forecaster = TimestralForecaster.from_pretrained(raw_dir, device="cpu", max_context=CTX)
    eval_forecaster.model.load_state_dict(_load_file(raw_ckpt))
    eval_forecaster.model.eval()

    logger.info("eval start", test_origins=len(test_origins))
    preds_raw = _eval_torch(eval_forecaster, series, test_origins, use_ridge)
    logger.info("eval raw done", sec=round(time.time() - t0, 1))
    eval_forecaster.model.load_state_dict(model.state_dict())
    preds_ft = _eval_torch(eval_forecaster, series, test_origins, use_ridge)
    logger.info("eval ft done", sec=round(time.time() - t0, 1))
    models: dict[str, ModelMetrics] = {
        "raw-28M": _metrics(preds_raw, series, test_origins, levels),
        f"ft{inp.steps}-{inp.variant}": _metrics(preds_ft, series, test_origins, levels),
    }
    note = ""
    preds_ft1k = None
    try:
        try:
            import onnxruntime  # noqa: F401
        except ImportError:
            subprocess.run(
                ["uv", "pip", "install", "--python", sys.executable, "onnxruntime"],
                check=True, capture_output=True, timeout=600,
            )
        preds_ft1k = await _eval_ft1k_onnx(series, test_origins, use_ridge)
        models["ft1k-28M"] = _metrics(preds_ft1k, series, test_origins, levels)
    except Exception as e:  # ft1k ONNX eval is best-effort
        note = f"ft1k ONNX eval skipped: {e}"
    if inp.save_dir:
        import numpy as np
        from safetensors.torch import save_file

        os.makedirs(inp.save_dir, exist_ok=True)
        save_file(model.state_dict(), os.path.join(inp.save_dir, f"ft{inp.steps}-{inp.variant}.safetensors"))
        np.savez(
            os.path.join(inp.save_dir, f"preds-{inp.variant}.npz"),
            origins=np.asarray(test_origins),
            actual=np.stack([series.dk2[o + 1 : o + 1 + EVAL_H] for o in test_origins]),
            raw=np.stack(preds_raw), ft=np.stack(preds_ft),
            ft1k=np.stack(preds_ft1k) if preds_ft1k is not None else np.full((len(test_origins), EVAL_H, 21), np.nan),
        )
        logger.info("artifacts saved", dir=inp.save_dir)
    return FinetuneResult(
        variant=inp.variant,
        window_days=inp.window_days,
        steps=inp.steps,
        split={"train": len(train_origins), "val": len(val_origins), "test": len(test_origins)},
        train_log=train_log,
        val_pinball={"pinball_h48": round(val_pin, 4)},
        models=models,
        note=note,
    )


@workflows.workflow.define(
    name="dk2-elspot-finetune",
    workflow_display_name="DK2 Elspot Fine-tune",
    workflow_description=(
        "Fine-tunes mistralai/Timestral-28M for 800 steps (AdamW lr 1e-5, batch 4, horizon 48 h, "
        "pinball over 21 quantiles) on a trailing one-year walk-forward set of DK2 day-ahead prices "
        "with the current 13 covariate rows, either with DE/SE3 masked beyond +36 h (noridge) or "
        "ridge-filled (ridge), strict temporal train/val/test split, then compares raw 28M vs the "
        "shipped ft1k ONNX vs the new checkpoint on the held-out test origins (H=168)."
    ),
)
class Dk2ElspotFinetuneWorkflow:
    @workflows.workflow.entrypoint
    async def run(self, input: FinetuneInput) -> FinetuneResult:
        if input.variant not in ("noridge", "ridge"):
            raise ValueError("variant must be 'noridge' or 'ridge'")
        if input.steps < 1 or input.window_days < 60:
            raise ValueError("steps >= 1 and window_days >= 60 required")
        data = await fetch_finetune_data(input.window_days)
        return await finetune_and_eval(data, input)
