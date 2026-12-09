# Fine-tuning experiment: Timestral-28M, 800 steps, trailing 1 year, current 13 covariates

Ran via the `dk2-elspot-finetune` workflow code (`apps/worker/src/worker/workflows/dk2_elspot_finetune.py`)
on 2026-12-09. Raw results: `ft800-noridge-1y.json`, `ft800-ridge-1y.json`.

## Setup

- Model: `mistralai/Timestral-28M` (raw checkpoint, served as byte-parts in `../models/` because the
  managed worker's HF CDN egress was too slow for a cold 113 MB download).
- Recipe (per `elspot-dk2/README.md` "Fine-tuning" with the requested changes): **800 steps**, AdamW lr 1e-5,
  batch 4 origins, horizon 48 h, pinball over the 21 quantiles, grad clip 1.0, single DHF block forward.
- Data window: **trailing 365 days** (2025-12-09 → 2026-12-09), hourly UTC, DKK/MWh. Prices DK2/DE/SE3 from
  Energinet (Nord Pool fallback on 429); Open-Meteo archive+forecast for the DK point and the 3 N-German points.
- Covariates: the **current 13 ONNX rows** `[wind, temp, solar, DE, SE3, de_windpw, de_wind10, de_solar,
  de_temp, de_cloud, de_pres, enc_hour, enc_weekday]`, app-faithful (`buildOnnxInputs`: DE/SE3 only where
  published ≤ +36 h past the origin; target encodings outside the graph).
- Variants: `noridge` (DE/SE3 NaN beyond +36 h) and `ridge` (walk-forward 38-feature ridge fill beyond +36 h,
  trained per origin on published hours only — the shipped app fill).
- Split: strict temporal **train/val/test = 70/15/15** over origins every 2 days → 132 train / 28 val /
  9 test origins. Val pinball (H=48): noridge 33.09, ridge 37.02 DKK/MWh.
- Test scoring: same 9 held-out origins (2026-08-24 → 2026-12-08), H=168, per-day-ahead MAE as % of that
  day's mean actual, pooled; plus mean pinball over 21 quantiles and q10–q90 coverage.

## Comprehensive comparison (same 9 test origins, H=168)

### Variant: noridge (DE/SE3 NaN beyond +36 h)

| model | overall MAE% | day 1 | day 2 | day 3 | day 4 | day 5 | day 6 | day 7 | pinball | q10–q90 cov |
|---|---|---|---|---|---|---|---|---|---|---|
| raw 28M | 25.99 | 5.88 | 11.48 | 21.81 | 22.88 | 40.62 | 36.40 | 35.13 | 184.05 | 36.5% |
| **ft800-noridge** | **24.14** | 6.06 | 10.81 | 18.68 | 20.91 | 37.63 | 33.98 | 33.66 | 181.54 | 22.0% |
| ft1k 28M (shipped) | 19.81 | 9.22 | 9.23 | 14.14 | 15.99 | 31.69 | 27.30 | 25.12 | 131.28 | 53.9% |

### Variant: ridge (DE/SE3 ridge-filled beyond +36 h)

| model | overall MAE% | day 1 | day 2 | day 3 | day 4 | day 5 | day 6 | day 7 | pinball | q10–q90 cov |
|---|---|---|---|---|---|---|---|---|---|---|
| raw 28M | 35.35 | 5.77 | 21.73 | 35.09 | 38.05 | 48.17 | 47.69 | 43.39 | 262.20 | 22.5% |
| **ft800-ridge** | **34.52** | 6.04 | 18.16 | 34.12 | 36.63 | 47.93 | 47.17 | 43.64 | 267.70 | 12.5% |
| ft1k 28M (shipped) | 28.17 | 8.93 | 16.54 | 25.85 | 28.13 | 38.45 | 38.64 | 34.40 | 194.15 | 31.5% |

## Reading

- The 800-step 1-year fine-tune beats the raw checkpoint in the **same covariate regime** on all horizons
  pooled (noridge 24.1 vs 26.0; ridge 34.5 vs 35.3), but the gain is modest and concentrated in days 2–4.
- The shipped **ft1k** (1000 steps on trailing 3.4 y) remains the strongest overall on this test window
  (19.8% noridge / 28.2% ridge), especially on pinball and band coverage. On day 1 the raw model is best
  here (5.8–5.9% vs ft1k 8.9–9.2%) — note the README's ft1k backtest used a spike-heavy Jun–Dec 2026 window
  where ft1k won day 1 decisively (23.3% vs 34.0%); windows differ, so day-1 ordering is window-dependent.
- The ridge fill **hurt days 3–7 on this test window** (raw 26.0% → 35.3% overall), opposite to the README's
  7-month backtest where it helped (31.65 → 27.65 on day 3). Val pinball agrees (33.1 noridge vs 37.0 ridge).
  So for a trailing-1-year fine-tune, the no-ridge covariates are the better regime on this data.
- Training: 800 steps took ~17.6 min on 4 CPU threads (loss 59 → ~11); no instability.

## Reproduce

- Managed: deployment `dk2-elspot-finetune` serving this branch, workflow `dk2-elspot-finetune` with
  `{"steps": 800, "window_days": 365, "variant": "noridge" | "ridge"}`. (Note: the managed worker was ~50–100x
  slower than a 5-core sandbox CPU for 28M training — a single train step took >20 min there — so the reported
  runs were executed on an equivalent local harness running the same workflow module; the workflow remains
  runnable on the managed deployment for smaller step counts.)
- Locally: `python3` with `torch` (CPU), `onnxruntime`, `httpx` and the vendored `packages/py/timestral` on
  `sys.path`, then `fetch_finetune_data(365)` → `finetune_and_eval(...)` from
  `apps/worker/src/worker/workflows/dk2_elspot_finetune.py`.
