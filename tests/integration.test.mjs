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
import { verifiedPhone } from '../scripts/scrape_seed.mjs';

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
  assert.equal(body.counts.facilities, 251);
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
  assert.equal(first.body.total, 251);
  assert.equal(first.body.items.length, 50);
  assert.equal(first.body.limit, 50);
  const second = await get('/api/facilities?offset=50');
  assert.notEqual(second.body.items[0].id, first.body.items[0].id);
  assert.equal((await get('/api/facilities?limit=500')).body.limit, 200);

  assert.equal((await get('/api/facilities?type=hospital')).body.total, 101);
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

test('P3: Kerala + ECHS resolves to the seeded Kerala ECHS hospital with KL context', async () => {
  const { body } = await get('/api/assist', {
    method: 'POST',
    body: { query: 'ECHS empanelled hospital', state: 'KL', schemeCode: 'ECHS', lang: 'en' },
  });
  const keralaEchs = seeded.prepare(`SELECT id, name_en FROM facilities WHERE state_code = 'KL' AND facility_type = 'hospital'
    AND EXISTS (SELECT 1 FROM json_each(scheme_codes_json) WHERE value = 'ECHS')`).all();
  assert.ok(keralaEchs.length > 0, 'the seed has no ECHS hospital in Kerala');
  assert.deepEqual([...body.matchedFacilities].sort(), keralaEchs.map((row) => row.id).sort());
  assert.ok(keralaEchs.some((row) => body.answerEn.includes(row.name_en)));
  assert.doesNotMatch(body.answerEn, /Gandhi Hospital/, 'never name a Telangana hospital for a Kerala query');

  // The facility listing the modal asks about stays inside Kerala.
  const facilities = await get('/api/facilities?state=KL&scheme=ECHS');
  assert.ok(facilities.body.total > 0);
  assert.ok(facilities.body.items.every((item) => item.stateCode === 'KL'));
});

test('P3: Telangana + State Schemes (Aarogyasri) answers AAROGYASRI_TS, never CGHS', async () => {
  const { body } = await get('/api/assist', {
    method: 'POST',
    body: { query: 'What documents are needed for Aarogyasri?', state: 'TS', schemeScope: 'state', lang: 'en' },
  });
  assert.equal(body.matchedSchemes[0], 'AAROGYASRI_TS');
  assert.match(body.answerEn, /Aarogyasri Health Care Scheme \(Telangana\)/);
  assert.match(body.answerHi, /आरोग्यश्री/);
  assert.doesNotMatch(body.answerEn, /Central Government Health Scheme/);
  for (const id of body.matchedFacilities) {
    const row = seeded.prepare('SELECT state_code FROM facilities WHERE id = ?').get(id);
    assert.equal(row.state_code, 'TS', `${id} is outside Telangana`);
  }
});

test('P4/P6/P8: helplines are callable and every state has its own offline helplines', async () => {
  const ka = await get('/api/facilities?state=KA&type=helpline');
  assert.ok(ka.body.total >= 2);
  assert.ok(ka.body.items.every((item) => item.helpline), 'a helpline row must carry its number');
  assert.ok(ka.body.items.some((item) => item.helpline === '108'));
  assert.ok(ka.body.items.some((item) => item.helpline === '104'));

  const catalog = loadTsModule('src/data/catalog.ts');
  for (const state of catalog.fallbackStates) {
    const rows = catalog.fallbackFacilities.filter((f) => f.stateCode === state.code && f.facilityType === 'helpline');
    assert.ok(rows.some((f) => f.helpline === '108'), `${state.code} offline 108`);
    assert.ok(rows.some((f) => f.helpline === '104'), `${state.code} offline 104`);
  }
});

test('P7: no seeded facility invents a phone number or claims unverified 24x7 service', async () => {
  const phones = seeded.prepare('SELECT id, phone, source_url, facility_type FROM facilities WHERE phone IS NOT NULL').all();
  for (const row of phones) {
    assert.match(row.phone, /^0\d{2,4}-\d{6,8}$/);
    assert.ok(row.source_url, `${row.id} phone has no published source`);
    assert.equal(verifiedPhone(row.id), row.phone, `${row.id} carries a phone that is not a published number`);
  }
  const unverified = seeded.prepare(`SELECT COUNT(*) AS n FROM facilities
    WHERE is_24x7 = 1 AND facility_type NOT IN ('helpline')`).get().n;
  assert.equal(unverified, 0, 'only 24x7 emergency helplines may claim round-the-clock service');
  const bloodBanks = seeded.prepare(`SELECT COUNT(*) AS n FROM facilities WHERE facility_type = 'blood_bank' AND is_24x7 = 1`).get().n;
  assert.equal(bloodBanks, 0, 'blood banks must not claim unverified 24x7 opening');
});
