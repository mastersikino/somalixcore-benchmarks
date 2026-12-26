# Somalix™ Reproducible Code Benchmark Scorecard

- **Run ID**: `bmk-acbd058c`
- **Timestamp**: `2026-12-09T10:08:48.282Z`
- **Runtime**: Node `v22.23.5` | Python `Python 3.11.2` | esbuild `0.25.12`
- **Generator Backend**: `offline-ast`
- **Reproducibility SHA-256**: `b194bf57406a3f487830554528c50052e27f923790985c7370b72ceb82a2e254`

## Methodology Disclosure (Important for Leaderboard Integrity)

- **One-Shot (`pass@1`)**: Raw single-attempt output with no compiler or test feedback.
- **Somalix™ Closed-Loop**: Iterative AST + sandbox compiler/stderr repair loop (`maxRetries <= 2`).
- Leaderboards comparing pure `pass@1` (e.g., EvalPlus base) evaluate single-shot mode; agentic/scaffold leaderboards (e.g., SWE-bench Agentic) evaluate closed-loop repair.

## Built-In Verification Suites (One-Shot `pass@1` vs Somalix™ Closed-Loop)

| Suite | Tasks | One-Shot `pass@1` | Somalix™ Closed-Loop | Gain | Avg Latency |
|---|---:|---:|---:|---:|---:|
| `humaneval-plus` | 5 | 20% (1/5) | **100%** (5/5) | +80% | 163.3 ms |
| `livecodebench` | 5 | 20% (1/5) | **100%** (5/5) | +80% | 489 ms |
| `swe-bench-verified` | 5 | 20% (1/5) | **100%** (5/5) | +80% | 482 ms |

**Overall Score**: `20%` one-shot → **`100%`** closed-loop (+80% gain) in 5681.8 ms.

## Full 542-Task Official EvalPlus Evaluation (Greedy `pass@1` vs Somalix™ Closed-Loop)

| Dataset | Tasks | Mode | Base (`pass@1`) | EvalPlus+ (`pass@1`) | Gain vs One-Shot |
|---|---:|---|---:|---:|---:|
| **HumanEval+** | 164 | `ministral-3:3b` One-Shot (Greedy) | 76.2% | 72.0% | — |
| **HumanEval+** | 164 | **Somalix™ Sovereign API + Closed-Loop** (`max_retries=2`) | **97.0%** | **93.3%** | **+21.3 pts** |
| **MBPP+** | 378 | `ministral-3:3b` One-Shot (Greedy) | 68.3% | 56.1% | — |
| **MBPP+** | 378 | **Somalix™ Sovereign API + Closed-Loop** (`max_retries=2`) | **98.9%** | **86.5%** | **+30.4 pts** |

## Full 500-Task Official SWE-bench Verified Evaluation (`qwen3.8:27b` Apache-2.0)

| Suite | Tasks | Engine / Mode | Non-Empty | Resolved | Notes |
|---|---:|---|---:|---:|---|
| **SWE-bench Verified** | 500/500 | **Somalix V4.4** (Official prebuilt Docker Hub) | 345 | **22.20% (111/500)** | 32.17% non-empty · 0 apply fails · $9.82 Modal |
| **SWE-bench Verified** | **500/500** | **Somalix V5.2** (Zero-leakage Docker repro arbiter) | **454** | **29.40% (147/500)** | **32.38%** non-empty · **+7.20 pts (+36)** vs V4.4 · **+2.60 pts** vs Cohere Command A (111B · 26.8%) |
| **SWE-bench Verified** | **500/500** | **Somalix V5.3** (In-Docker closed-loop + AST/SymPy/Z3 guard) | **458** | **30.00% (150/500)** | **32.75%** non-empty · **+7.80 pts (+39 · +35.1% rel.)** vs V4.4 · **+3.20 pts** vs Cohere Command A (111B) · SHA-256 `preds_v53.jsonl` `5d904824...e2ce` |

## Zero-Token-Waste & Sovereignty Metrics (4-Pillar Efficiency)

- **Tokens Consumed (1-Hop AST + Contract-First)**: `4364` vs `89500` brute-force baseline (**20.5x savings**)
- **PII External Egress**: `0 bytes` (Air-Gap & Québec Law 25 Certified)

