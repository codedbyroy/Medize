#!/usr/bin/env bash
#
# scripts/d1_local.sh — applies db/schema.sql + db/seed.sql to a local Cloudflare D1
# database through the real wrangler CLI, then verifies the seeded row counts.
#
#   ./scripts/d1_local.sh                      # throwaway state dir (default)
#   MEDIZE_D1_STATE=.wrangler/state ./scripts/d1_local.sh   # keep state for `npm run dev:api`
#
# Exit 0 = schema and seed applied and counts match (22 schemes, 250 facilities).

set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."

WRANGLER="./node_modules/.bin/wrangler"
export WRANGLER_SEND_METRICS=false
STATE_DIR="${MEDIZE_D1_STATE:-$(mktemp -d)}"
CLEANUP=0
if [ -z "${MEDIZE_D1_STATE:-}" ]; then CLEANUP=1; fi
cleanup() { if [ "$CLEANUP" = 1 ]; then rm -rf "$STATE_DIR"; fi; }
trap cleanup EXIT

if [ ! -x "$WRANGLER" ]; then
  echo "FATAL: wrangler is not installed (run npm install)"
  exit 1
fi

run_d1() { "$WRANGLER" d1 execute medize --local --persist-to "$STATE_DIR" "$@" --json; }

echo "==> applying db/schema.sql to local D1 ($STATE_DIR)"
run_d1 --file db/schema.sql > /dev/null

echo "==> applying db/seed.sql to local D1"
run_d1 --file db/seed.sql > /dev/null

echo "==> verifying seeded row counts"
COUNTS_JSON="$(run_d1 --command "SELECT (SELECT COUNT(*) FROM schemes) AS schemes, (SELECT COUNT(*) FROM facilities) AS facilities, (SELECT COUNT(*) FROM facilities WHERE facility_type = 'hospital') AS hospitals")"
node -e '
  const parsed = JSON.parse(process.argv[1]);
  const row = parsed[0].results[0];
  const expected = { schemes: 22, facilities: 250, hospitals: 100 };
  let ok = true;
  for (const [key, value] of Object.entries(expected)) {
    const status = row[key] === value ? "ok" : "MISMATCH";
    if (row[key] !== value) ok = false;
    console.log(`  ${status}: ${key} = ${row[key]} (expected ${value})`);
  }
  if (!ok) process.exit(1);
' "$COUNTS_JSON"
echo "D1 LOCAL APPLY PASSED"
