# HumanEval+ Official EvalPlus Results — Somalix Scaffold (2026-12-19)

- **Model**: `Qwen/Qwen2.5-Coder-3B-Instruct` (Tesla T4, greedy decoding)
- **Track**: Agentic / Scaffolded (public docstring & AST checks only, zero hidden-test leakage)
- **Dataset**: `HumanEval+` (164/164 tasks)

| Metric (`evalplus.evaluate`) | Baseline (Raw Model) | Somalix Scaffold (1-pass public repair) | Delta |
| :--- | :---: | :---: | :---: |
| **`humaneval` (base tests)** | **0.683** (68.3%) | **0.689** (68.9%) | **+0.6 pt** |
| **`humaneval+` (base + extra tests)** | **0.665** (66.5%) | **0.671** (67.1%) | **+0.6 pt** |

## SHA-256 Integrity
- `baseline_raw.jsonl`: `115cebd37bd0f6095b93a4d83330ac9a3a32bf78399780ff3a0e0957fb991e08`
- `somalix_scaffold_samples.jsonl`: `9168b9aa485802cfa97fd9d9ee49a7ac10acbb31e86b8dae93f5982f138cebbd`
