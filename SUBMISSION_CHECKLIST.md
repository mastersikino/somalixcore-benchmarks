# Checklist Plug & Play de Publication Externe (Somalix™)

1. **GitHub Public (Immédiat — 2 min)**
   ```bash
   cd benchmarks/publish-kit
   git init
   git add .
   git commit -m "chore: publish reproducible Somalix benchmark kit"
   git branch -M main
   git remote add origin https://github.com/<VOTRE_COMPTE>/somalixcore-benchmarks.git
   git push -u origin main
   ```

2. **EvalPlus Leaderboard (HumanEval+ & MBPP+)**
   - Exécutez `export SOMALIX_API_KEY="<VOTRE_JETON_TEMPORAIRE>" && bash evalplus-submit.sh`
   - Soumettez les résultats générés sur `https://github.com/evalplus/evalplus`.

3. **LiveCodeBench & SWE-bench Verified**
   - LiveCodeBench : `https://github.com/LiveCodeBench/LiveCodeBench` (branchez `OPENAI_BASE_URL="https://cogninet.ca/api/somalix/v1"`)
   - SWE-bench Verified : `https://github.com/SWE-bench/experiments` (ouvrez une PR avec vos logs de trajectoire et patchs vérifiés)

4. **Chatbot Arena (LMArena) & Artificial Analysis**
   - Fournissez lors de la demande d'intégration API :
     - **Base URL** : `https://cogninet.ca/api/somalix/v1`
     - **Model ID** : `ministral-3:3b`
     - **API Key** : générez un jeton temporaire dédié (et révoquez-le après audit).
