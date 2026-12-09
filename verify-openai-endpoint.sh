#!/usr/bin/env bash
set -euo pipefail

BASE_URL="${OPENAI_BASE_URL:-https://cogninet.ca/api/somalix/v1}"
HEALTH_URL="${BASE_URL%/api/somalix/v1}/api/health"

echo "[1/3] Test de disponibilité serveur : ${HEALTH_URL}"
curl -fsS "${HEALTH_URL}" && echo ""

echo "[2/3] Test liste des modèles OpenAI (/models) : ${BASE_URL}/models"
curl -fsS "${BASE_URL}/models" && echo ""

if [ -n "${SOMALIX_API_KEY:-}" ] || [ -n "${OPENAI_API_KEY:-}" ]; then
  KEY="${SOMALIX_API_KEY:-${OPENAI_API_KEY}}"
  echo "[3/3] Test d'inférence réel (/chat/completions)..."
  curl -fsS -X POST "${BASE_URL}/chat/completions" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer ${KEY}" \
    -d '{"model":"'"${SOMALIX_MODEL:-ministral-3:3b}"'","stream":false,"messages":[{"role":"user","content":"Reply with OK"}]}' && echo ""
else
  echo "[3/3] Astuce: export SOMALIX_API_KEY='VOTRE_JETON_30J' puis relancez pour tester /chat/completions."
fi
