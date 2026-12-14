#!/usr/bin/env bash
#
# scripts/gate.sh — Medize quality gate (Phase 1 + Phase 2 + integration).
#
# Checks:
#   1. Secret-leak scan (GROQ_API_KEY / GEMINI_API_KEY / OPENROUTER_API_KEY never hardcoded)
#   2. D1 schema + seed SQL validity (executes schema.sql + seed.sql on real SQLite)
#   3. D1 local apply via the real wrangler CLI (schema + seed, row counts verified)
#   4. Seed reproducibility (db/seed.sql matches the scraper catalog byte-for-byte)
#   5. Offline fallback reproducibility (src/data/catalog.ts matches the seed catalog)
#   6. TypeScript typecheck (frontend+shared project and Worker project)
#   7. Automated tests (node --test: seed, secrets, Worker API on real SQLite, UI, integration)
#   8. Production build (vite build)
#
# Usage: ./scripts/gate.sh     (exit 0 = all green)

set -uo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."

PASS=0
FAIL=0
FAILED_STEPS=()
TOTAL=8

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
if [ ! -x node_modules/.bin/tsc ] || [ ! -x node_modules/.bin/wrangler ]; then
  echo "node_modules missing — running npm install…"
  npm install --no-audit --no-fund || { echo "FATAL: npm install failed"; exit 1; }
fi

run_step "1/${TOTAL} Secret-leak scan" node scripts/secret_scan.mjs
run_step "2/${TOTAL} D1 schema + seed SQL validity" node scripts/check_sql.mjs
run_step "3/${TOTAL} D1 local apply (wrangler d1 execute --local)" bash scripts/d1_local.sh
run_step "4/${TOTAL} Seed reproducibility (scrape_seed --check)" node scripts/scrape_seed.mjs --check
run_step "5/${TOTAL} Offline fallback reproducibility (gen_fallback --check)" node scripts/gen_fallback.mjs --check
run_step "6/${TOTAL} TypeScript typecheck" npm run --silent typecheck
run_step "7/${TOTAL} Tests (node --test)" npm run --silent test
run_step "8/${TOTAL} Production build (vite build)" npm run --silent build

echo ""
echo "=============================================================================="
echo "GATE SUMMARY: ${PASS} passed, ${FAIL} failed (of ${TOTAL})"
if [ "${FAIL}" -gt 0 ]; then
  printf '  FAILED: %s\n' "${FAILED_STEPS[@]}"
  echo "GATE FAILED"
  exit 1
fi
echo "GATE PASSED"
exit 0
