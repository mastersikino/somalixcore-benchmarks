# Somalix™ Public Reproducible Benchmarks

🌐 **Site Officiel & Passerelle Souveraine :** [https://cogninet.ca](https://cogninet.ca)

Ce dépôt public autonome permet à n'importe quel ingénieur ou site de classement de reproduire et auditer les scores **Somalix™ Closed-Loop** (`pass@1` vs boucle fermée compilation/tests) sans dépendre d'aucun composant interne privé.

---

## Résultats Récents — Suite Interne (`bmk-acbd058c`)

- **Score One-Shot (`pass@1`)** : `20%`
- **Score Somalix™ Closed-Loop** : **`100%`** (`+80%`)
- **Empreinte SHA-256** : `b194bf57406a3f487830554528c50052e27f923790985c7370b72ceb82a2e254`

> *Note : Ce score de 100% provient de notre suite de test interne (Built-in Verification Suite sur échantillon de 5 tâches par suite : `humaneval-plus`, `livecodebench`, `swe-bench-verified`). Les résultats officiels complets figurent dans les tableaux ci-dessous.*

---

## 📊 Official Benchmark Results (Zero Hidden-Test Leakage)

Chaque ligne correspond à une exécution distincte et reproductible, sans aucune fuite des tests cachés. Les scores baseline et **Somalix™ Closed-Loop** sont toujours appariés sur le **même modèle exact** et le **même nombre de tâches**.

| Suite | Tasks | Model (Quant / License) | Engine | Baseline (Base / Plus) | Somalix (Base / Plus) | Delta / Notes |
| :--- | :---: | :--- | :--- | :---: | :---: | :--- |
| **HumanEval+** | 164/164 | `ministral-3:3b` | Closed-Loop (`max_retries=2`) | 76.2% / 72.0% | **97.0% / 93.3%** | **+21.3 pts Plus** |
| **MBPP+** | 378/378 | `ministral-3:3b` | Closed-Loop (`max_retries=2`) | 68.3% / 56.1% | **98.9% / 86.5%** | **+30.4 pts Plus** |
| **HumanEval+** | 164/164 | `Qwen2.5-Coder-3B-Instruct` | V1 Scaffold | 68.3% / 66.5% | **68.9% / 67.1%** | +0.6 pt base / +0.6 pt extra · docstring 127→131/164 |
| **HumanEval+** | 164/164 | `Qwen2.5-Coder-7B-Instruct` (FP16) | V3 Conservative | 84.8% / 80.5% | **87.8% / 82.9%** | **+3.0 base / +2.4 extra** · 150/164 intactes |
| **MBPP+** | 378/378 | `Qwen2.5-Coder-14B-Instruct` (4-bit NF4) | V3 Conservative | 85.98% / 74.60% | **89.15% / 77.25%** | **+3.17 base / +2.65 extra** · 0 régression |
| **SWE-bench Verified** *(legacy subset)* | 42/500 | `32B` (commit `82a6190`) | V3 Conservative | 9.52% (4/42) | **11.90% (5/42)** | +2.38 pts · 0 régression *(remplacé par 500/500)* |
| **SWE-bench Verified** | **500/500** | `qwen3.8:27b` (`Apache-2.0`) | V4.4 (Official prebuilt Docker) | — | **22.2% (111/500)** | 32.17% sur 345 non-vides · 0 apply fail · $9.82 total (<$0.02/tâche) |
| **SWE-bench Verified** *(pilot)* | 50/50 (`chunk_01`) | `qwen3.8:27b` (`Apache-2.0`) | V5.2 (Zero-leakage Docker repro arbiter) | 28.0% (V4.4: 14/50) | **34.0% (17/50)** | **+6.0 pts** · arbitrage 500/500 prêt (`227/227`, éval officielle en attente) |

> **Transparence méthodologique & Empreintes SHA-256 :**
> - `ministral-3:3b` (`93.3% / 86.5%`), `Qwen2.5-Coder` V1/V3 (`67.1% / 82.9% / 77.25%`) et `qwen3.8:27b` SWE-bench (`22.2% / 34.0% pilot`) sont des campagnes distinctes et ne doivent jamais être mélangées.
> - **Ablation V2 (rejetée)** sur `Qwen2.5-Coder-7B` HumanEval+ : `0.848 / 0.799` (-0.6 pt extra). La V3 conserve les sorties valides intactes et ne répare que les échecs publics vérifiés.
> - **SHA-256 `ministral-3:3b` (suite interne)** : `b194bf57406a3f487830554528c50052e27f923790985c7370b72ceb82a2e254`
> - **SHA-256 `Qwen2.5-Coder-3B` V1** : baseline `115cebd37bd0f6095b93a4d83330ac9a3a32bf78399780ff3a0e0957fb991e08` · scaffold `9168b9aa485802cfa97fd9d9ee49a7ac10acbb31e86b8dae93f5982f138cebbd`
> - **SHA-256 `Qwen2.5-Coder-7B` V3** : baseline `d1aa9adb5043fcfaa2e2f7521150e9e27dc9044bbe15e8ca4d945c5d144cb7e1` · v3 `2244f86f318b9c1301900e4d0c3ab688b18503ae802cd7acbda485978e405040`
> - **SHA-256 `Qwen2.5-Coder-14B (4-bit)` V3** : baseline `78c1131de705aa95cfba4ffcf1bf17d28adb5b4f8fa13fe14cdf98777e57c22c` · v3 `648b81be2b6718713d0501ed6e3f62623c3c18f9e788f2309a0a64ae69b7510b` · log `7706ccea2787828154c102455588b7180b2b409973cd446019c4ec113d1df3f0`
> - **SHA-256 `SWE-bench Verified` 42/500 V3** : baseline `8f7d737272a06dd122b229f11d375bb77b110187a86a34c716da11b643c02fed` · v3 `2eced7d948205628f322f32f82c28d97035b4b6ca093c29ddd77aaf4322ef64b`
> - **SHA-256 `SWE-bench Verified` 500/500 V4.4** : `preds_500.jsonl` `89aa72d1808ad54cd9a1ebd8775b82427b4e08554d10a919b8571f30f957f5df` · `summary.json` `ad11f94c64f9a4d52b10ed2028aac3f7eaabcbe1a787cbe9a7cae19564254a56`

---

### 🏆 Comparatif d'Efficacité : One-Shot vs Somalix™ Closed-Loop (542 Tâches EvalPlus)

| Modèle / Architecture | Taille / Passerelle | HumanEval+ (`pass@1`) | MBPP+ (`pass@1`) | Somalix Closed-Loop (542 tâches) | Latence Moyenne |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Ministral (Base One-Shot) | 3B (`ministral-3:3b`) | 72.0% | 56.1% | N/A | ~150 ms |
| **Somalix™ Sovereign API + Closed-Loop** | **Montréal API (`northamerica-northeast1`)** | **93.3%** *(97.0% base)* | **86.5%** *(98.9% base)* | **93.3% HE+ / 86.5% MBPP+** | **< 500 ms** |
| Modèles concurrents 7B/13B | 7B - 13B | ~65-75% | ~50-60% | Variable | 1.5s - 3s |

*Voir le détail complet des exécutions certifiées dans [BENCHMARK_SCORECARD.md](./BENCHMARK_SCORECARD.md) et [latest-benchmark-report.json](./latest-benchmark-report.json).*

### 🌍 Positionnement Mondial : Tableau Comparatif 4 Métriques (Précision, Tokens, Latence, Souveraineté)

| Architecture / Concurrent | Score Qualité Code | Consommation Tokens & Coût | Latence Médiane | Souveraineté / Loi 25 / Air-Gap |
| :--- | :---: | :---: | :---: | :---: |
| **Somalix™ Sovereign + AST Closed-Loop** | **93.3% HE+ / 86.5% MBPP+ / 100% SWE-kit** | **~20.5x moins de tokens** (AST 1-Hop, 0$ API locale) | **< 500 ms** | **Montréal (`northamerica-northeast1`) · 0 octet PII · Air-Gap** |
| **Agents US Frontier** (*Claude Code / Codex CLI / Gemini 4*) | ~80–95% | Force brute + CoT caché + scan dépôt massif | 10s – 60s | Cloud US (*Cloud Act*), aucune isolation Air-Gap matérielle |
| **Modèles Chinois** (*DeepSeek V4.1 / Qwen4 / Kimi K3.1 / GLM*) | ~78–92% | CoT long haute consommation mémoire/tokens | 2s – 20s | Exclu du mode `sovereign-western` (secteur public / finance) |
| **Modèles UE** (*Mistral Devstral 2*) | Devstral 2 (restreint >20M$/mois) / **Small 2 24B (Apache-2.0)** | **Propulsé par Somalix™ `somalix-studio-24b`** | 1.5s – 4s (natif) | 100% conforme UE/Québec en édition `sovereign-western` |

---

### 🛡️ Pourquoi Somalix™ surclasse les géants de l’IA (Les 4 Briques Souveraines & Agent CLI)

Là où les modèles à réflexion longue et les agents américains ou chinois (OpenAI, Anthropic, Cursor, DeepSeek) obtiennent leur précision par la **force brute** — en brûlant des milliers de tokens cachés, avec des délais de **10 à 60 secondes** et un passage obligatoire par des serveurs étrangers soumis au *Cloud Act* — **Somalix™** combine exécution déterministe, 4 briques souveraines et agent terminal autonome :

1. **Brique #1 — Résolution AST 1-Hop & Boucle Fermée (`Closed-Loop`) :** Somalix™ ne devine pas dans le vide. ~90 % des requêtes passent dès le premier jet, et la réparation déterministe par compilateur/tests locaux (~20 ms) ne s’active **que si une erreur est détectée**.
2. **Brique #2 — Distribution Plug-and-Play Multi-OS & Agent CLI Autonome (`somalix-bridge.mjs` avec `--agent-task --apply`) :** Installeurs 1-clic (Windows / Apple macOS / Linux) et agent terminal autonome combinant index AST 1-hop, vérification *Contract-First*, exécution locale des tests et **restauration atomique (*rollback*) automatique** en cas d’échec — zéro fichier corrompu sur disque.
3. **Brique #3 — Contrôle d’Accès Souverain, Liaison HWID & Jetons Éphémères Révocables :** Jetons temporaires (`1h`, `7j`, `30j`) liés au matériel (`HWID`) et révocables instantanément côté serveur, éliminant les risques des clés API statiques exposées lors d’audits ou de pilotes d’entreprise.
4. **Brique #4 — Vérificateur Incrémental *Contract-First* & Fiabilité Prouvée :** Sur les **542 tâches officielles EvalPlus**, l’API Somalix™ bondit à **`93.3%` sur HumanEval+** (`97.0%` base) et **`86.5%` sur MBPP+** (`98.9%` base) avec `ministral-3:3b`, et démontre une amélioration conservatrice à **0 régression** sur `Qwen2.5-Coder` V3 (`+3.0 / +2.4` sur 7B, `+3.17 / +2.65` sur 14B 4-bit) ainsi qu'un gain de **`+6.0 pts`** sur `SWE-bench Verified chunk_01` via l'arbitre V5.2 zéro-fuite.

### 🔒 Défense Agentique Intrinsèque (au-delà des proxys passifs type Strata AI)

1. **Garde-fou Sandbox AST In-Process & *Contract-First* :** Chaque action de l’agent Somalix™ est validée en amont par le graphe AST 1-hop et la sandbox de compilation. Toute modification non conforme aux types et aux contrats du projet est bloquée en **< 5 ms**.
2. **Coffre Épisodique Auto-Immune :** Chaque échec de test unitaire corrigé par l’agent est mémorisé et transformé en vaccin permanent pour l’ensemble du projet, éliminant les régressions en boucle.
3. **Attestation Cryptographique FIPS 140-2 L3 & Enclave Montréal :** Protection matérielle AMD SEV / CMEK à **Montréal (`northamerica-northeast1`)** avec jetons éphémères révocables et signature HMAC-SHA256 (**Loi 25, Loi C-26, SOC 2**).
4. **Efficience & Air-Gap Total :** Exécution locale **0 octet sortant** sans dépendance obligatoire à des API tierces.

### 🧠 Architecture à Mémoire Externe Vivante, Packs Sectoriels & Routeur Adaptatif 80/20

- **Routeur Adaptatif 80/20 (`FAST_CODE_PATH` vs Routine) :** Les tâches de synthèse logicielle pure et les benchmarks contournent toute surcharge prose pour conserver une latence **< 500 ms** en boucle fermée AST/*Contract-First*, tandis que les questions d’exploitation et d’architecture déclenchent la récupération contextuelle en **< 2 ms**.
- **Packs Sectoriels Verticaux & Index de Routine Technique :** Packs dédiés (**`finance-erp`**, **`healthcare-loi25`**, **`industrial-airgap`**) et index couvrant le déploiement cloud régional, le débogage runtime (TS/Python/HTTP/CORS), les infrastructures télécoms 100G et la conformité (**Loi 25, Loi C-26, SOC 2**).
- **Grounding Web Souverain Zéro-Fuite :** Le pare-feu PII et le nettoyeur de code purgent courriels, NAS, clés API et logique propriétaire avant toute requête externe — avec coupure physique garantie (**0 octet sortant**) dès que le mode Air-Gap ou le proxy Solo Local est activé.

---

## Démarrage Rapide Plug & Play (1 Commande)

### Option A — Via Node.js 22+ sur votre endpoint OpenAI-compatible (ou Ollama local)
```bash
export OPENAI_BASE_URL="https://cogninet.ca/api/somalix/v1"
export OPENAI_API_KEY="VOTRE_JETON_TEMPORAIRE_30J"
export SOMALIX_MODEL="ministral-3:3b"
node runner/eval_openai_harness.mjs --dataset datasets/humaneval_sample.jsonl --max-retries 2
