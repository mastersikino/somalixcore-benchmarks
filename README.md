# SomalixCore Benchmarks

Public, reproducible evaluation artifacts comparing baseline open-weights coding models against **Somalix V3 Conservative** (execution-verified repair with rollback on unverified edits — **0 regressions** across all published runs).

## Summary of Published Results (584 Unique Official Tasks)

| Benchmark | Tasks | Model | Harness | Baseline | Somalix V3 | Delta | Regressions | Artifacts |
|---|---:|---|---|---:|---:|---:|---:|---|
| **SWE-bench Verified** *(fixed subset)* | 42 / 500 | `Qwen/Qwen2.5-Coder-32B-Instruct` | `swebench==4.1.0` (Modal) | 4/42 (9.52%) | **5/42 (11.90%)** | **+2.38 pts** (+25% rel.) | **0** | [`results/swebench_verified_42_qwen32b_v3_2026-12-20`](./results/swebench_verified_42_qwen32b_v3_2026-12-20) |
| **MBPP+** | 378 | `Qwen/Qwen2.5-Coder-14B-Instruct` (4-bit NF4) | EvalPlus | 85.98% base / 74.60% +extra | **89.15% base / 77.25% +extra** | **+3.17 / +2.65 pts** | **0 / 0** | [`results/mbpp_plus_qwen14b_4bit_v3_2026-12-19`](./results/mbpp_plus_qwen14b_4bit_v3_2026-12-19) |
| **HumanEval+** | 164 | `Qwen/Qwen2.5-Coder-7B-Instruct` (FP16) | EvalPlus | 84.8% base / 80.5% +extra | **87.8% base / 82.9% +extra** | **+3.0 / +2.4 pts** | **0** | [`results/humaneval_plus_qwen7b_v3_2026-12-19`](./results/humaneval_plus_qwen7b_v3_2026-12-19) |
| **HumanEval+** *(V1)* | 164 | `Qwen/Qwen2.5-Coder-3B-Instruct` | EvalPlus | 68.3% base / 66.5% +extra | **68.9% base / 67.1% +extra** | **+0.6 / +0.6 pt** | **0** | [`results/humaneval_plus_qwen3b_2026-12-19`](./results/humaneval_plus_qwen3b_2026-12-19) |

*Unique task count: `164` (HumanEval+) + `378` (MBPP+) + `42` (SWE-bench Verified fixed subset) = **584** distinct tasks. Both HumanEval+ runs (3B & 7B) evaluate the same 164 tasks.*

## Transparency & Limitations
- **SWE-bench Verified (42/500)** is a fixed repo-balanced subset, not a full 500-task leaderboard submission. Modal infrastructure errors (`ImageBuildError`) occurred on 3 baseline tasks and 4 Somalix tasks and are documented inside the result directory. Gained task: `pallets__flask-5014`.
- **HumanEval+ 7B** also includes the rejected V2 ablation (`0.848 / 0.799`, `-0.6 pt` extra) published honestly alongside V3.
- **No proprietary implementation details** are exposed in this repository; each directory provides verifiable outputs, reports, and checksums.

## Self-Hosted Sovereign Deployment (Pilot Ready)
- **PR Gatekeeper + Local Ollama**: tested with `docker compose` (internal zero-egress network for Ollama, non-root read-only container for the API, HMAC-SHA256 + SBOM SHA-256 merge verdicts).
- **Compliance Readiness**: designed to facilitate **Law 25 (Québec)** and **PIPEDA / LPRPDE (Canada)** assessments via a dedicated EFVP/PIA template and pre-production checklist (independent legal/security review still required per deployment).
