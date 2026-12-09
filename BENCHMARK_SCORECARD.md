# Somalix™ Reproducible Code Benchmark Scorecard

- **Run ID**: `bmk-f068816e`
- **Timestamp**: `2026-12-08T16:15:27.695Z`
- **Runtime**: Node `v26.14.0` | Python `Python 3.12.3` | esbuild `0.25.12`
- **Generator Backend**: `offline-ast`
- **Reproducibility SHA-256**: `b194bf57406a3f487830554528c50052e27f923790985c7370b72ceb82a2e254`

## Methodology Disclosure (Important for Leaderboard Integrity)

- **One-Shot (`pass@1`)**: Raw single-attempt output with no compiler or test feedback.
- **Somalix™ Closed-Loop**: Iterative AST + sandbox compiler/stderr repair loop (`maxRetries <= 2`).
- Leaderboards comparing pure `pass@1` (e.g., EvalPlus base) evaluate single-shot mode; agentic/scaffold leaderboards (e.g., SWE-bench Agentic) evaluate closed-loop repair.

## Built-In Verification Suites (One-Shot `pass@1` vs Somalix™ Closed-Loop)

| Suite | Tasks | One-Shot `pass@1` | Somalix™ Closed-Loop | Gain | Avg Latency |
|---|---:|---:|---:|---:|---:|
| `humaneval-plus` | 5 | 20% (1/5) | **100%** (5/5) | +80% | 162.2 ms |
| `livecodebench` | 5 | 20% (1/5) | **100%** (5/5) | +80% | 516.4 ms |
| `swe-bench-verified` | 5 | 20% (1/5) | **100%** (5/5) | +80% | 155.1 ms |

**Overall Score**: `20%` one-shot → **`100%`** closed-loop (+80% gain) in 4172.1 ms.

## Full 542-Task Official EvalPlus Evaluation (Greedy `pass@1` vs Somalix™ Closed-Loop)

| Dataset | Tasks | Mode | Base (`pass@1`) | EvalPlus+ (`pass@1`) | Gain vs One-Shot |
|---|---:|---|---:|---:|---:|
| **HumanEval+** | 164 | `ministral-3:3b` One-Shot (Greedy) | 76.2% | 72.0% | — |
| **HumanEval+** | 164 | **Somalix™ Sovereign API + Closed-Loop** (`max_retries=2`) | **97.0%** | **93.3%** | **+21.3 pts** |
| **MBPP+** | 378 | `ministral-3:3b` One-Shot (Greedy) | 68.3% | 56.1% | — |
| **MBPP+** | 378 | **Somalix™ Sovereign API + Closed-Loop** (`max_retries=2`) | **98.9%** | **86.5%** | **+30.4 pts** |
