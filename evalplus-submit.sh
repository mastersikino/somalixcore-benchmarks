#!/usr/bin/env bash
set -euo pipefail

# ==============================================================================
# Somalix™ Plug & Play — Official EvalPlus (HumanEval+ / MBPP+) Runner
# Generates official JSONL results compatible with evalplus/evalplus.github.io PR
# ==============================================================================

BASE_URL="${OPENAI_BASE_URL:-https://cogninet.ca/api/somalix/v1}"
MODEL_NAME="${SOMALIX_MODEL:-ministral-3:3b}"
DATASET="${EVALPLUS_DATASET:-humaneval}"

if [ -z "${SOMALIX_API_KEY:-}" ] && [ -z "${OPENAI_API_KEY:-}" ]; then
  echo "ERREUR: Définissez d'abord votre jeton temporaire (ex: essai public 1h ou jeton 30j) :"
  echo "  export SOMALIX_API_KEY='VOTRE_JETON_TEMPORAIRE'"
  exit 1
fi

export OPENAI_BASE_URL="${BASE_URL}"
export OPENAI_API_KEY="${SOMALIX_API_KEY:-${OPENAI_API_KEY}}"

echo "[1/3] Installation / vérification de evalplus..."
python3 -m pip install --upgrade evalplus >/dev/null

echo "[2/3] Exécution officielle EvalPlus (${DATASET}) sur ${OPENAI_BASE_URL} (${MODEL_NAME})..."
evalplus.evaluate \
  --model "${MODEL_NAME}" \
  --dataset "${DATASET}" \
  --backend openai \
  --greedy

echo "[3/3] Terminé ! Récupérez le fichier evalplus_results/${DATASET}/*.jsonl généré pour ouvrir votre PR sur github.com/evalplus/evalplus"
