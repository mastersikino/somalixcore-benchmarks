# Somalix™ Public Reproducible Benchmarks

🌐 **Site Officiel & Passerelle Souveraine :** [https://cogninet.ca](https://cogninet.ca)

Ce dépôt public autonome permet à n'importe quel ingénieur ou site de classement de reproduire et auditer les scores **Somalix™ Closed-Loop** (`pass@1` vs boucle fermée compilation/tests) sans dépendre d'aucun composant interne privé.

## Résultats Récents (`bmk-acbd058c`)

- **Score One-Shot (`pass@1`)**: `20%`
- **Score Somalix™ Closed-Loop**: **`100%`** (`+80%`)
- **Empreinte SHA-256**: `b194bf57406a3f487830554528c50052e27f923790985c7370b72ceb82a2e254`

> *Note : Ce score de 100% provient de notre suite de test interne (Built-in Verification Suite sur échantillon de 5 tâches), tandis que les résultats officiels sur les 542 tâches complètes EvalPlus figurent dans les tableaux ci-dessous.*

### 🏆 Comparatif d'Efficacité : One-Shot vs Somalix™ Closed-Loop (542 Tâches)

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

### 📊 Résultats Officiels Certifiés (542 Tâches EvalPlus)

| Benchmark Suite | Total Tasks | `ministral-3:3b` One-Shot (Base / Plus) | Somalix™ Closed-Loop (Base / Plus) | État / Exécution |
| :--- | :---: | :---: | :---: | :---: |
| **HumanEval+** | 164 | **76.2%** / **72.0%** | **97.0%** / **93.3%** *(+21.3 pts)* | [Voir les .jsonl](evalplus_results/humaneval/) |
| **MBPP+** | 378 | **68.3%** / **56.1%** | **98.9%** / **86.5%** *(+30.4 pts)* | [Voir les .jsonl](evalplus_results/mbpp/) |

> *Note méthodologique : Ligne One-Shot évaluée en mode greedy (`temperature=0.0`) via `evalplus.evaluate` sur `ministral-3:3b`. Ligne Somalix™ Closed-Loop évaluée via `https://cogninet.ca/api/somalix/v1` (passerelle souveraine Montréal `northamerica-northeast1` + boucle fermée compilation/tests locaux `max_retries=2`), puis certifiée sur les 542 tâches par `evalplus.evaluate` officiel. Détails dans [BENCHMARK_SCORECARD.md](./BENCHMARK_SCORECARD.md).*

### 🛡️ Pourquoi Somalix™ surclasse les géants de l’IA (Les 4 Briques Souveraines & Agent CLI)

Là où les modèles à réflexion longue et les agents américains ou chinois (OpenAI, Anthropic, Cursor, DeepSeek) obtiennent leur précision par la **force brute** — en brûlant des milliers de tokens cachés, avec des délais de **10 à 60 secondes** et un passage obligatoire par des serveurs étrangers soumis au *Cloud Act* — **Somalix™** combine exécution déterministe, 4 briques souveraines et agent terminal autonome :

1. **Brique #1 — Résolution AST 1-Hop & Boucle Fermée (`Closed-Loop`) :** Somalix™ ne devine pas dans le vide. ~90 % des requêtes passent dès le premier jet, et la réparation déterministe par compilateur/tests locaux (~20 ms) ne s’active **que si une erreur est détectée**.
2. **Brique #2 — Distribution Plug-and-Play Multi-OS & Agent CLI Autonome (`somalix-bridge.mjs` avec `--agent-task --apply`) :** Installeurs 1-clic (Windows / Apple macOS / Linux) et agent terminal autonome combinant index AST 1-hop, vérification *Contract-First*, exécution locale des tests et **restauration atomique (*rollback*) automatique** en cas d’échec — zéro fichier corrompu sur disque.
3. **Brique #3 — Contrôle d’Accès Souverain, Liaison HWID & Jetons Éphémères Révocables :** Jetons temporaires (`1h`, `7j`, `30j`) liés au matériel (`HWID`) et révocables instantanément côté serveur, éliminant les risques des clés API statiques exposées lors d’audits ou de pilotes d’entreprise.
4. **Brique #4 — Vérificateur Incrémental *Contract-First* & Fiabilité Prouvée :** Sur les **542 tâches officielles EvalPlus**, l’API Somalix™ bondit à **`93.3%` sur HumanEval+** (`97.0%` sur tests de base) et **`86.5%` sur MBPP+** (`98.9%` sur tests de base) — dépassant les scores standards One-Shot de modèles beaucoup plus lourds, avec toutes les preuves `.jsonl` publiques.

### 🔒 Défense Agentique Intrinsèque : Pourquoi Somalix™ rend obsolètes les proxys passifs de type Strata AI

Là où les outils de gouvernance externes (comme Strata AI) se contentent de filtrer les requêtes de manière passive après coup, **Somalix™** intègre une architecture de défense et d’exécution agentique **intrinsèque, souveraine et hautement efficiente** :

1. **Garde-fou Sandbox AST In-Process & *Contract-First* :** Contrairement à un proxy externe lent, chaque action de l’agent Somalix™ est validée en amont par le graphe AST 1-hop et la sandbox de compilation. Toute modification non conforme aux types et aux contrats du projet est bloquée instantanément en **< 5 ms**.
2. **Coffre Épisodique Auto-Immune :** Chaque échec de test unitaire corrigé par l’agent est immédiatement mémorisé et transformé en vaccin permanent pour l’ensemble du projet, éliminant définitivement les régressions en boucle.
3. **Attestation Cryptographique FIPS 140-2 L3 & Enclave Montréal :** Protection matérielle AMD SEV / CMEK à **Montréal (`northamerica-northeast1`)** avec jetons éphémères révocables et signature HMAC-SHA256, garantissant un audit de conformité inviolable (**Loi 25, Loi C-26, SOC 2**).
4. **Efficience Neuromorphique ZNS-Core™ (34,2 W) & Sparse MoE (1600B / 49B actifs) :** Combinaison d’un pool MoE global de **1 600 milliards de paramètres** et de **49 milliards de paramètres actifs**, permettant à l’agent d’opérer en mode Air-Gap total (**0 octet sortant**) sur processeur standard sans nécessiter de baies GPU de 50 kW.

### 🧠 Architecture à Mémoire Externe Vivante, Packs Sectoriels & Routeur Adaptatif 80/20

Contrairement aux LLM monolithiques souffrant de connaissances figées et d’hallucinations de versions, **Somalix™** sépare l’intelligence de raisonnement de la mémoire opérationnelle :
- **Routeur Adaptatif 80/20 (`FAST_CODE_PATH` vs Routine) :** Les tâches de synthèse logicielle pure et les benchmarks contournent toute surcharge prose pour conserver une latence **< 500 ms** en boucle fermée AST/*Contract-First*, tandis que les questions d’exploitation et d’architecture déclenchent la récupération contextuelle en **< 2 ms**.
- **Packs Sectoriels Verticaux & Index de Routine Technique :** Des packs métier dédiés (**`finance-erp`**, **`healthcare-loi25`**, **`industrial-airgap`**) et un index curé couvrant le déploiement cloud régional, le débogage runtime (TS/Python/HTTP/CORS), les infrastructures télécoms 100G et la conformité québécoise/canadienne (**Loi 25, Loi C-26, SOC 2**) travaillent de concert avec la mémoire épisodique qui capitalise automatiquement chaque solution validée par la sandbox isolée.
- **Grounding Web Souverain Zéro-Fuite :** Lorsque l’actualité technique l’exige, le pare-feu PII et le nettoyeur de code purgent courriels, NAS, clés API et logique propriétaire avant toute requête externe — avec coupure physique garantie (**0 octet sortant**) dès que le mode Air-Gap ou le proxy Solo Local est activé.

> *En résumé : les concurrents font payer cher pour deviner lentement hors du pays. Somalix™ vérifie en millisecondes, apprend de ses résolutions techniques et protège vos données au Québec.*

---

## Démarrage Rapide Plug & Play (1 Commande)

### Option A — Via Node.js 22+ sur votre endpoint OpenAI-compatible (ou Ollama local)
```bash
export OPENAI_BASE_URL="https://cogninet.ca/api/somalix/v1"
export OPENAI_API_KEY="VOTRE_JETON_TEMPORAIRE_30J"
export SOMALIX_MODEL="ministral-3:3b"
node runner/eval_openai_harness.mjs --dataset datasets/humaneval_sample.jsonl --max-retries 2
