#!/usr/bin/env node
/**
 * scripts/gen_fallback.mjs — generates src/data/catalog.ts, the offline fallback
 * the React app uses when the Worker /api/* is unreachable.
 *
 * The fallback is a representative slice of the same seed catalog that
 * db/seed.sql is built from (scripts/scrape_seed.mjs):
 *   - all scheme programmes (4 central + every state scheme),
 *   - per state/UT: one empanelled hospital (preferring one linked to a state
 *     scheme) plus every hospital linked to a central scheme this state is the
 *     only source of (ECHS / CGHS / ESIC), one Jan Aushadhi Kendra, one blood
 *     bank and every state-owned emergency helpline (108 / 104) — so an offline
 *     `?state=KL&scheme=ECHS` and `?state=BR&type=helpline` still answer (P3/P8),
 *   - the national helplines.
 * So the offline view covers every state, all four facility types and both
 * scheme levels, and it cannot drift from the database contents.
 *
 *   node scripts/gen_fallback.mjs           # write src/data/catalog.ts
 *   node scripts/gen_fallback.mjs --check   # fail if the committed file is stale
 */

import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildCatalog } from './scrape_seed.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const OUT_FILE = path.join(ROOT, 'src', 'data', 'catalog.ts');

const PER_STATE_TYPES = ['hospital', 'jan_aushadhi', 'blood_bank'];
/** Central schemes whose empanelment list differs per state — kept offline per state. */
const CENTRAL_LINKED_SCHEMES = ['ECHS', 'CGHS', 'ESIC'];
/** State-owned emergency helplines: included for every state (all of them, not one sample). */
const PER_STATE_HELPLINES = 'helpline';

/** Fields of the API `Scheme` contract (see shared/types.ts); the seed may carry extras. */
const SCHEME_FIELDS = [
  'id', 'code', 'nameEn', 'nameHi', 'level', 'stateCode', 'descriptionEn', 'descriptionHi',
  'eligibilityEn', 'eligibilityHi', 'coverageEn', 'coverageHi', 'documents', 'helpline', 'officialUrl', 'sourceUrl',
];
/** Fields of the API `Facility` contract. */
const FACILITY_FIELDS = [
  'id', 'nameEn', 'nameHi', 'facilityType', 'stateCode', 'stateNameEn', 'stateNameHi', 'district', 'city',
  'addressEn', 'addressHi', 'phone', 'helpline', 'latitude', 'longitude', 'schemeCodes', 'documents',
  'is24x7', 'cashless', 'officialUrl', 'sourceUrl',
];
const project = (record, fields) => Object.fromEntries(fields.map((field) => [field, record[field] ?? null]));

/** Picks the representative subset of a catalog (deterministic, catalog order). */
export function selectFallback(catalog) {
  const { schemes, facilities, states } = catalog;
  const stateCodes = states.map((s) => s.code).filter((code) => code !== 'IN');
  const selected = [];
  for (const code of stateCodes) {
    const stateSchemeCodes = new Set(schemes.filter((s) => s.stateCode === code).map((s) => s.code));
    const inState = facilities.filter((f) => f.stateCode === code);
    for (const type of PER_STATE_TYPES) {
      const candidates = inState.filter((f) => f.facilityType === type);
      if (!candidates.length) continue;
      const linked = type === 'hospital'
        ? candidates.find((f) => f.schemeCodes.some((c) => stateSchemeCodes.has(c)))
        : undefined;
      const primary = linked ?? candidates[0];
      selected.push(primary);
      if (type === 'hospital') {
        // Central-scheme empanelment is per-state, so the offline catalogue keeps
        // every other hospital that carries ECHS / CGHS / ESIC in this state.
        selected.push(...candidates.filter((f) => f !== primary
          && f.schemeCodes.some((code) => CENTRAL_LINKED_SCHEMES.includes(code))));
      }
    }
    // Every state-emergency helpline for the state (108 ambulance, 104 health line).
    selected.push(...inState.filter((f) => f.facilityType === PER_STATE_HELPLINES));
  }
  const nationalHelplines = facilities.filter((f) => f.stateCode === 'IN');
  const fallbackFacilities = [...selected, ...nationalHelplines];
  return {
    states: states.filter((s) => s.code !== 'IN').map((s) => ({ code: s.code, nameEn: s.en, nameHi: s.hi })),
    schemes: schemes.map((scheme) => project(scheme, SCHEME_FIELDS)),
    facilities: fallbackFacilities.map((facility) => project(facility, FACILITY_FIELDS)),
  };
}

/** Renders the TypeScript module. One record per line keeps diffs reviewable. */
export function renderFallbackTs(catalog) {
  const selection = selectFallback(catalog);
  const lines = [];
  lines.push('// src/data/catalog.ts — GENERATED FILE, do not edit by hand.');
  lines.push('// Regenerate: node scripts/gen_fallback.mjs   |   Verify: node scripts/gen_fallback.mjs --check');
  lines.push('// Offline fallback for the React app when /api/* is unreachable. Live API data always wins.');
  lines.push("import type { Facility, Scheme } from '../../shared/types';");
  lines.push('');
  lines.push('export interface StateOption { code: string; nameEn: string; nameHi: string; }');
  lines.push('');
  lines.push('export const fallbackStates: StateOption[] = [');
  for (const state of selection.states) lines.push(`  ${JSON.stringify(state)},`);
  lines.push('];');
  lines.push('');
  lines.push('export const fallbackSchemes: Scheme[] = [');
  for (const scheme of selection.schemes) lines.push(`  ${JSON.stringify(scheme)},`);
  lines.push('];');
  lines.push('');
  lines.push('export const fallbackFacilities: Facility[] = [');
  for (const facility of selection.facilities) lines.push(`  ${JSON.stringify(facility)},`);
  lines.push('];');
  lines.push('');
  return lines.join('\n');
}

function main() {
  const checkOnly = process.argv.slice(2).includes('--check');
  const rendered = renderFallbackTs(buildCatalog());
  if (checkOnly) {
    let existing = '';
    try {
      existing = readFileSync(OUT_FILE, 'utf8');
    } catch {
      console.error(`CHECK FAILED: ${path.relative(ROOT, OUT_FILE)} is missing. Run: node scripts/gen_fallback.mjs`);
      process.exit(1);
    }
    if (existing !== rendered) {
      console.error(`CHECK FAILED: ${path.relative(ROOT, OUT_FILE)} is out of date. Run: node scripts/gen_fallback.mjs`);
      process.exit(1);
    }
    console.log(`CHECK OK: ${path.relative(ROOT, OUT_FILE)} matches the seed catalog.`);
    return;
  }
  writeFileSync(OUT_FILE, rendered, 'utf8');
  const selection = selectFallback(buildCatalog());
  console.log(
    `Wrote ${path.relative(ROOT, OUT_FILE)} — ${selection.schemes.length} schemes, ${selection.facilities.length} facilities, ${selection.states.length} states/UTs.`,
  );
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) main();
