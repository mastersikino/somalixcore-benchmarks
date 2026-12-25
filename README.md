# SomalixCore Benchmarks
## Official Benchmark Results

Every row reports a distinct, reproducible run with **zero hidden-test leakage**. Raw model baselines and Somalix™ closed-loop scores are always paired on the exact same model and task count.

| Suite | Tasks | Model (Quant / License) | Engine | Baseline (Base / Plus) | Somalix (Base / Plus) | Delta / Notes |
| :--- | ---: | :--- | :--- | :---: | :---: | :--- |
| **HumanEval+** | 164/164 | `ministral-3:3b` | Closed-Loop (`max_retries=2`) | 76.2% / 72.0% | **97.0% / 93.3%** | **+21.3 pts Plus** |
| **MBPP+** | 378/378 | `ministral-3:3b` | Closed-Loop (`max_retries=2`) | 68.3% / 56.1% | **98.9% / 86.5%** | **+30.4 pts Plus** |
| **HumanEval+** | 164/164 | `Qwen2.5-Coder-7B-Instruct` (FP16) | V3 Conservative | 84.8% / 80.5% | **87.8% / 82.9%** | **+3.0 base / +2.4 extra** · 0 reg |
| **MBPP+** | 378/378 | `Qwen2.5-Coder-14B-Instruct` (4-bit NF4) | V3 Conservative | 85.98% / 74.60% | **89.15% / 77.25%** | **+3.17 base / +2.65 extra** · 0 reg |
| **SWE-bench Verified** | **500/500** | `qwen3.8:27b` (`Apache-2.0`) | V4.4 (Official prebuilt Docker) | — | **22.2% (111/500)** | 32.17% on 345 non-empty · 0 apply fails · `$9.82` total (`<$0.02/task`) |
| **SWE-bench Verified** *(pilot)* | 50/50 (`chunk_01`) | `qwen3.8:27b` (`Apache-2.0`) | V5.2 (Zero-leakage Docker repro arbiter) | 28.0% (`V4.4`: 14/50) | **34.0% (17/50)** | **+6.0 pts** · `500/500` full run in progress |

> **Transparency note:** `ministral-3:3b` (`93.3%` / `86.5%`) and `Qwen2.5-Coder` V3 (`82.9%` / `77.25%`) are separate evaluation runs and must not be mixed. Full `V4.4` (`500/500`) archives include SHA-256 checksums (`preds_500.jsonl`: `89aa72d1808ad54cd9a1ebd8775b82427b4e08554d10a919b8571f30f957f5df`). Earlier `42/500` SWE-bench subsets are superseded by the full `500/500` evaluation.

