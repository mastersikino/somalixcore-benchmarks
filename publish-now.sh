#!/usr/bin/env bash
set -euo pipefail

# ==============================================================================
# Somalix™ Plug & Play — Guided 1-Command Verification, Benchmark & GitHub Push
# ==============================================================================

export OPENAI_BASE_URL="${OPENAI_BASE_URL:-https://cogninet.ca/api/somalix/v1}"
export SOMALIX_MODEL="${SOMALIX_MODEL:-ministral-3:3b}"

if [ -z "${SOMALIX_API_KEY:-}" ] && [ -z "${OPENAI_API_KEY:-}" ]; then
  read -r -s -p "Collez votre jeton temporaire Somalix (invisible à l'écran) : " INPUT_KEY
  echo ""
  export SOMALIX_API_KEY="${INPUT_KEY}"
fi

export OPENAI_API_KEY="${SOMALIX_API_KEY:-${OPENAI_API_KEY}}"

echo ""
echo "[1/4] Vérification de l'API publique OpenAI-compatible (${OPENAI_BASE_URL})..."
bash verify-openai-endpoint.sh

echo ""
echo "[2/4] Exécution du banc OpenAI Closed-Loop sur datasets/humaneval_sample.jsonl..."
node runner/eval_openai_harness.mjs --dataset datasets/humaneval_sample.jsonl --max-retries 2

echo ""
echo "[3/4] Préparation du dépôt Git local..."
if [ ! -d .git ]; then
  git init
  git branch -M main
fi
git add .
if ! git diff --cached --quiet; then
  git commit -m "chore: publish reproducible Somalix benchmark kit"
fi

if [ -n "${GITHUB_REPO_URL:-}" ]; then
  git remote remove origin 2>/dev/null || true
  git remote add origin "${GITHUB_REPO_URL}"
  git push -u origin main
  echo "✅ Dépôt poussé sur ${GITHUB_REPO_URL}"
else
  echo "▶ Pour pousser sur GitHub, exécutez :"
  echo "  git remote add origin https://github.com/<VOTRE_COMPTE>/somalixcore-benchmarks.git && git push -u origin main"
fi

echo ""
echo "[4/4] Pour lancer EvalPlus officiel et générer le .jsonl de Pull Request :"
echo "  bash evalplus-submit.sh"
