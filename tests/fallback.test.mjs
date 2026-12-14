import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { buildCatalog } from '../scripts/scrape_seed.mjs';
import { renderFallbackTs, selectFallback } from '../scripts/gen_fallback.mjs';
import { ROOT } from './helpers/bundle.mjs';

test('src/data/catalog.ts is generated from the seed catalog (deterministic, not stale)', () => {
  const committed = readFileSync(path.join(ROOT, 'src', 'data', 'catalog.ts'), 'utf8');
  assert.equal(committed, renderFallbackTs(buildCatalog()), 'run: node scripts/gen_fallback.mjs');
});

test('fallback selection covers all states, the four facility types and every scheme', () => {
  const selection = selectFallback(buildCatalog());
  assert.equal(selection.schemes.length, buildCatalog().schemes.length);
  assert.ok(selection.states.length >= 25);
  const types = new Set(selection.facilities.map((f) => f.facilityType));
  assert.deepEqual([...types].sort(), ['blood_bank', 'helpline', 'hospital', 'jan_aushadhi']);
  const states = new Set(selection.facilities.map((f) => f.stateCode));
  for (const state of selection.states) assert.ok(states.has(state.code), `no facility for ${state.code}`);
});
