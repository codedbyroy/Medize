#!/usr/bin/env bash
#
# scripts/gate.sh — Medize Phase 1 quality gate.
#
# Checks:
#   1. Secret-leak scan (GROQ_API_KEY / GEMINI_API_KEY / OPENROUTER_API_KEY never hardcoded)
#   2. D1 schema + seed SQL validity (executes schema.sql + seed.sql on real SQLite)
#   3. Seed reproducibility (db/seed.sql matches the scraper catalog byte-for-byte)
#   4. TypeScript typecheck (frontend+shared project and Worker project)
#   5. Automated tests (node --test)
#
# Usage: ./scripts/gate.sh     (exit 0 = all green)

set -uo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."

PASS=0
FAIL=0
FAILED_STEPS=()

run_step() {
  local name="$1"
  shift
  echo ""
  echo "=============================================================================="
  echo "==> ${name}"
  echo "=============================================================================="
  if "$@"; then
    PASS=$((PASS + 1))
    echo "RESULT: PASS — ${name}"
  else
    FAIL=$((FAIL + 1))
    FAILED_STEPS+=("${name}")
    echo "RESULT: FAIL — ${name}"
  fi
}

echo "Medize gate starting in $(pwd)"

# Ensure toolchain is present (idempotent, skips when already installed).
if [ ! -x node_modules/.bin/tsc ]; then
  echo "node_modules missing — running npm install…"
  npm install --no-audit --no-fund || { echo "FATAL: npm install failed"; exit 1; }
fi

run_step "1/5 Secret-leak scan" node scripts/secret_scan.mjs
run_step "2/5 D1 schema + seed SQL validity" node scripts/check_sql.mjs
run_step "3/5 Seed reproducibility (scrape_seed --check)" node scripts/scrape_seed.mjs --check
run_step "4/5 TypeScript typecheck" npm run --silent typecheck
run_step "5/5 Tests" npm run --silent test

echo ""
echo "=============================================================================="
echo "GATE SUMMARY: ${PASS} passed, ${FAIL} failed"
if [ "${FAIL}" -gt 0 ]; then
  printf '  FAILED: %s\n' "${FAILED_STEPS[@]}"
  echo "GATE FAILED"
  exit 1
fi
echo "GATE PASSED"
exit 0
