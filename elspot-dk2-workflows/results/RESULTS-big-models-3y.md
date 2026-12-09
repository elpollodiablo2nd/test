# Head-to-head: larger Timestral checkpoints on DK2 (trailing 3.4 y window, no-ridge inputs)

Same recipe as ft1k where memory allows: AdamW lr 1e-5, pinball over 21 quantiles, grad clip 1.0,
horizon 48 h, origins every 2 days, strict 70/15/15 temporal split (438 train / 94 val / 31 test),
H=168 eval on the 31 held-out test origins, 13 covariate rows with DE/SE3 NaN beyond +36 h.
Prices for the 3.4 y window from the keyless energy-charts API (EUR->DKK at 7.6002, the ft1k source);
Energinet/Nord Pool only reach ~2 months back.

| model | overall MAE% | pinball | q10-q90 cov | d1 | d2 | d3 | d4 | d5 | d6 | d7 |
|---|---|---|---|---|---|---|---|---|---|---|
| raw-209M (zero-shot) | 30.30 | 143.51 | 35.0% | 6.0 | 16.8 | 32.1 | 32.2 | 42.9 | 41.1 | 37.3 |
| raw-123M (zero-shot) | 29.30 | 136.53 | 41.2% | 6.1 | 16.2 | 31.4 | 31.3 | 41.6 | 40.0 | 34.9 |
| **ft1000-123M** (1000 steps) | **25.85** | **114.04** | **52.0%** | 6.0 | 11.3 | 27.5 | 27.5 | 37.7 | 35.6 | 31.9 |
| raw-28M (zero-shot) | 27.66 | 130.80 | 38.2% | 6.4 | 13.8 | 28.2 | 29.5 | 40.3 | 38.5 | 33.2 |
| ft800-28M (800 steps, 3.4 y) | 25.19 | 118.83 | 39.8% | 6.4 | 10.4 | 25.0 | 26.9 | 37.8 | 35.2 | 31.0 |
| **ft1k-28M (shipped, 1000 steps, 3.4 y)** | **20.17** | **88.41** | **58.5%** | 10.1 | 12.5 | 19.8 | 20.2 | 28.9 | 25.4 | 22.1 |

Reading:
- Bigger is NOT better zero-shot here: raw-209M (30.3%) > raw-123M (29.3%) > raw-28M (27.7%) overall MAE%.
- 1000-step fine-tuning helps the 123M a lot (29.3 -> 25.9) but it still trails the shipped ft1k-28M (20.2%).
- ft1k-28M remains the best model at every horizon except day 1 (raw/ft models win day 1 via published DE/SE3).
- 209M fine-tuning does not fit the 6 GB sandbox (OOM at train step 1 even at batch 1 / 1 thread; zero-shot eval only). It would need a bigger worker.

Caveats: batch size 1 (123M) instead of the recipe's 4 to fit memory; test window differs from the
1 y runs (last ~15% of 3.4 y, 31 origins vs 9). APK for the app: https://github.com/elpollodiablo2nd/el-forecast/releases/download/dev/elspot-dev.apk
