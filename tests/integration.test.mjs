/**
 * Full-stack data check: the Worker API runs against the real db/schema.sql +
 * db/seed.sql in SQLite (the same SQL that `wrangler d1 execute --local` applies),
 * and the offline fallback catalogue is verified to be a subset of that data.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { callWorker, d1, openDatabase } from './helpers/worker-harness.mjs';
import { loadTsModule, ROOT } from './helpers/bundle.mjs';

const seeded = openDatabase();
seeded.exec(readFileSync(path.join(ROOT, 'db', 'seed.sql'), 'utf8'));
const env = { DB: d1(seeded), APP_NAME: 'Medize' };
const get = async (url, options) => {
  const response = await callWorker(env, url, options);
  return { status: response.status, body: await response.json() };
};
const count = (sql) => seeded.prepare(sql).get().n;

test('GET /api/health reports the seeded D1 counts and no provider secrets', async () => {
  const { status, body } = await get('/api/health');
  assert.equal(status, 200);
  assert.equal(body.ok, true);
  assert.equal(body.db, 'ready');
  assert.deepEqual(body.counts, {
    schemes: count('SELECT COUNT(*) AS n FROM schemes'),
    facilities: count('SELECT COUNT(*) AS n FROM facilities'),
    states: count(`SELECT COUNT(*) AS n FROM (SELECT state_code FROM facilities UNION SELECT state_code FROM schemes WHERE state_code IS NOT NULL)`),
  });
  assert.equal(body.counts.schemes, 22);
  assert.equal(body.counts.facilities, 250);
  assert.deepEqual(body.providers, { groq: false, gemini: false, openrouter: false });
});

test('GET /api/states lists every seeded state/UT with live counts', async () => {
  const { body } = await get('/api/states');
  const ka = body.items.find((item) => item.code === 'KA');
  assert.deepEqual(ka, { code: 'KA', nameEn: 'Karnataka', nameHi: 'कर्नाटक', facilityCount: 10, schemeCount: 1 });
  assert.equal(body.items.length, count(`SELECT COUNT(DISTINCT code) AS n FROM (SELECT state_code AS code FROM facilities UNION SELECT state_code FROM schemes WHERE state_code IS NOT NULL)`));
  assert.ok(body.items.some((item) => item.code === 'IN'), 'national rows are listed as IN');
});

test('GET /api/schemes returns all 4 central + 18 state schemes, filterable by level and state', async () => {
  const all = await get('/api/schemes');
  assert.equal(all.body.items.length, 22);
  assert.equal((await get('/api/schemes?level=state')).body.items.length, 18);
  assert.equal((await get('/api/schemes?level=central')).body.items.length, 4);
  const ka = await get('/api/schemes?state=KA');
  assert.deepEqual(ka.body.items.map((item) => item.code), ['ARK_KA']);
  const search = await get('/api/schemes?q=ayushman');
  assert.ok(search.body.items.some((item) => item.code === 'PMJAY'));
});

test('GET /api/facilities pages (default 50, max 200), filters by type and scheme level', async () => {
  const first = await get('/api/facilities');
  assert.equal(first.body.total, 250);
  assert.equal(first.body.items.length, 50);
  assert.equal(first.body.limit, 50);
  const second = await get('/api/facilities?offset=50');
  assert.notEqual(second.body.items[0].id, first.body.items[0].id);
  assert.equal((await get('/api/facilities?limit=500')).body.limit, 200);

  assert.equal((await get('/api/facilities?type=hospital')).body.total, 100);
  assert.equal((await get('/api/facilities?type=blood_bank')).body.total, 47);
  assert.equal((await get('/api/facilities?type=jan_aushadhi')).body.total, 49);
  assert.equal((await get('/api/facilities?type=helpline')).body.total, 54);
});

test('"State Schemes" (level=state) returns exactly the facilities linked to a state-level scheme', async () => {
  const expected = count(`SELECT COUNT(DISTINCT f.id) AS n FROM facilities f, json_each(f.scheme_codes_json) AS j
    JOIN schemes s ON s.code = j.value WHERE s.level = 'state'`);
  assert.ok(expected > 0);
  const { body } = await get(`/api/facilities?level=state&limit=200`);
  assert.equal(body.total, expected);
  const stateCodes = new Set((await get('/api/schemes?level=state')).body.items.map((item) => item.code));
  for (const facility of body.items) {
    assert.ok(facility.schemeCodes.some((code) => stateCodes.has(code)), `${facility.id} has no state-level scheme`);
  }
  const karnataka = await get('/api/facilities?level=state&state=KA');
  assert.ok(karnataka.body.total > 0);
  assert.ok(karnataka.body.items.every((item) => item.stateCode === 'KA'));
});

test('GET /api/facilities combines state, type, scheme and free-text filters', async () => {
  const { body } = await get('/api/facilities?state=KA&type=hospital&scheme=ARK_KA');
  assert.ok(body.total > 0);
  for (const item of body.items) {
    assert.equal(item.stateCode, 'KA');
    assert.equal(item.facilityType, 'hospital');
    assert.ok(item.schemeCodes.includes('ARK_KA'));
  }
  const named = await get('/api/facilities?q=Bengaluru');
  assert.ok(named.body.total > 0);
});

test('POST /api/assist answers from the seeded catalogue with no provider keys (offline grounding)', async () => {
  const eligibility = await get('/api/assist', {
    method: 'POST',
    body: { query: 'What documents are needed for Ayushman Bharat?', state: 'KA', lang: 'en' },
  });
  assert.equal(eligibility.status, 200);
  assert.equal(eligibility.body.fallbackUsed, true);
  assert.equal(eligibility.body.providerUsed, null);
  assert.ok(eligibility.body.matchedSchemes.includes('PMJAY'));
  assert.match(eligibility.body.answerEn, /Ayushman|PM-JAY/);
  assert.ok(eligibility.body.answerEn.length > 40);

  const scheme = await get('/api/assist', {
    method: 'POST',
    body: { query: 'eligibility', schemeCode: 'ARK_KA', state: 'KA', lang: 'hi' },
  });
  assert.deepEqual(scheme.body.matchedSchemes, ['ARK_KA']);
  assert.ok(scheme.body.matchedFacilities.length > 0);
  assert.match(scheme.body.answerHi, /[\u0900-\u097F]/);
});

test('offline answer names a scheme-linked hospital, never an unrelated blood bank, for an eligibility question', async () => {
  const { body } = await get('/api/assist', {
    method: 'POST',
    body: { query: 'documents for Ayushman Bharat', state: 'KA', lang: 'en' },
  });
  assert.ok(body.matchedSchemes.includes('PMJAY'));
  assert.doesNotMatch(body.answerEn, /Matching facility: .*Blood Bank/);
  const linkedNames = seeded.prepare(`SELECT name_en FROM facilities WHERE state_code = 'KA' AND facility_type = 'hospital'
    AND EXISTS (SELECT 1 FROM json_each(scheme_codes_json) WHERE value = 'PMJAY')`).all().map((row) => row.name_en);
  assert.ok(linkedNames.length > 0);
  assert.ok(linkedNames.some((name) => body.answerEn.includes(name)), 'answer names a PMJAY-linked Karnataka hospital');
});

test('offline fallback catalogue is an exact, consistent subset of the seeded database', () => {
  const catalog = loadTsModule('src/data/catalog.ts');
  for (const scheme of catalog.fallbackSchemes) {
    const row = seeded.prepare('SELECT name_en, level, state_code, documents_json FROM schemes WHERE code = ?').get(scheme.code);
    assert.ok(row, `scheme ${scheme.code} missing from seed`);
    assert.equal(row.name_en, scheme.nameEn);
    assert.equal(row.level, scheme.level);
    assert.equal(row.state_code, scheme.stateCode);
  }
  for (const facility of catalog.fallbackFacilities) {
    const row = seeded.prepare('SELECT name_en, facility_type, state_code, scheme_codes_json FROM facilities WHERE id = ?').get(facility.id);
    assert.ok(row, `facility ${facility.id} missing from seed`);
    assert.equal(row.name_en, facility.nameEn);
    assert.equal(row.facility_type, facility.facilityType);
    assert.equal(row.state_code, facility.stateCode);
    assert.deepEqual(JSON.parse(row.scheme_codes_json), facility.schemeCodes);
  }
});
