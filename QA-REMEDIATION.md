# QA — 5th Agent friction-gap remediation (P0…P10)

Everything the QA pass flagged is covered by the automated gate. The checks below
run without a browser sandbox, so they can be reproduced anywhere:

```bash
./scripts/gate.sh          # 8/8: secret scan, SQL, D1 apply, reproducible seed +
                           # fallback, typecheck, 66 tests, production build
```

## What each finding now has

| # | Finding | Fix | Regression test |
|---|---------|-----|-----------------|
| P0 | Synthetic STD+8-digit phones, fake addresses, unverified `24x7` | `scripts/scrape_seed.mjs` no longer derives numbers: `verifiedPhone()` is an explicit allow-list of published switchboards (Kerala GMCs) and every other facility stores `phone = NULL`. Blood banks / hospitals are `is_24x7 = 0` unless the facility itself publishes it; only statewide emergency helplines stay 24x7. `DetailsDialog` shows a safe Google Maps **search** link, `Confirm timings via the helpline / official portal` and only dials a number that exists. `src/worker/llm.ts` scrubs any model-produced phone that is not in the grounding data. | `tests/seed.test.mjs` · `tests/integration.test.mjs` (P7) · `tests/worker.test.mjs` (P0 scrub) · `tests/ui.test.mjs` (links) |
| P1 | `gate.sh` red on test-only dummy secrets | `tests/worker.test.mjs` builds fixture credentials at runtime (`dummyKey()`), so the scanner keeps flagging real hardcoded keys but never trips on tests. | `scripts/secret_scan.mjs` (gate step 1) |
| P1 | Wrong scheme / wrong state in AI answers | `schemeScopeOf()` + `AssistRequest.schemeScope` carry the “State Schemes” scope; the modal always sends the **active** state filter; `llm.ts` ranks explicit code → scheme named in the question → state scope, and never substitutes a facility from another state (it says so honestly and points at 104/108). | `tests/worker.test.mjs` (P3) · `tests/integration.test.mjs` (P3) |
| P1 | No Kerala ECHS hospital | `Military Hospital, Pangode (ECHS network), Thiruvananthapuram` added to the KL catalog (ECHS + KASP_KL + PMJAY); `gen_fallback.mjs` keeps every per-state ECHS/CGHS/ESIC hospital offline too. | `tests/seed.test.mjs` · `tests/integration.test.mjs` |
| P1 | Helpline cards not callable | `callableNumber()` treats `helpline` as dialable; helpline cards render a `tel:` CTA, `DetailsDialog` renders `☎ Call now · 108`. | `tests/ui.test.mjs` · browser pass |
| P1 | 390×844 first card below the fold | `<=640px`: subtitle hidden, state select + facility chips first, advanced filters and the AI helper collapse behind `More filters` / AI toggle, tighter padding. Estimated first card top ≈ 378px (was ≈ 879px). | `tests/ui.test.mjs` (mobile rules) + layout estimate |
| P1 | Offline fallback lost state helplines | `gen_fallback.mjs` keeps **every** state helpline (108 + 104) for all states/UTs. | `tests/ui.test.mjs`, `tests/integration.test.mjs`, `tests/fallback.test.mjs` |
| P1 | Focus escaped the modal | `DetailsDialog` traps Tab/Shift+Tab and restores focus to the opener on Escape/Close. | browser pass (jsdom driven) |
| P2 | Hindi leaked English city names, `aria-label="Language"` | `cityLabel()` maps every seeded city to its published Devanagari name (same table in the Worker); `languageGroup` is `भाषा` for Hindi. | `tests/ui.test.mjs` (P9) |
| P2 | `compatibility_date` warning | `wrangler.toml` → `2025-07-18`. | gate step 3 (`wrangler d1 execute --local`) |

## Verification run for this change

* `./scripts/gate.sh` → **8/8 passed, 66/66 tests**.
* `MEDIZE_D1_STATE=.wrangler/state ./scripts/d1_local.sh` → 22 schemes / 251 facilities / 101 hospitals.
* `npm run dev:api` (Wrangler + local D1) + `npm run dev` (Vite, proxying `/api`):
  * `POST /api/assist {state:"TS", schemeScope:"state", query:"…Aarogyasri…"}` → `matchedSchemes: ["AAROGYASRI_TS"]`, no CGHS text.
  * `POST /api/assist {state:"KL", schemeCode:"ECHS"}` → Military Hospital Pangode, Thiruvananthapuram (no Telangana facility).
  * `GET /api/facilities?state=KL&scheme=ECHS` → 1 row; `GET /api/facilities?state=KA&type=helpline` → 108 + 104.
  * Only two facility phone numbers exist in the whole catalog (both published Kerala GMC switchboards); zero non-helpline rows claim 24×7.
* The production bundle was driven in jsdom (no Chromium is installable in this
  sandbox — the browser CDN and apt are unreachable) against both fixture APIs and
  the live Vite+Wrangler stack, covering P2, P3 (bar + modal), P4/P6, P7, P8, P10,
  plus smoke runs for `/`, `/?lang=hi`, `/?state=KA&scheme=PMJAY&lang=hi`,
  `/?state=DL&type=jan_aushadhi`.
