import test from 'node:test';
import assert from 'node:assert/strict';
import { callWorker, d1, insertRow, openDatabase } from './helpers/worker-harness.mjs';

const docs = JSON.stringify([{ id: 'aadhaar', en: 'Aadhaar card', hi: 'आधार कार्ड', required: true }]);
const SCHEMES = [
  { id: 'sch_pmjay', code: 'PMJAY', name_en: 'Ayushman Bharat PM-JAY', name_hi: 'आयुष्मान भारत', level: 'central', state_code: null, description_en: 'National cashless healthcare', description_hi: 'राष्ट्रीय स्वास्थ्य सेवा', eligibility_en: 'Eligible listed families', eligibility_hi: 'पात्र परिवार', coverage_en: 'Cashless hospital cover', coverage_hi: 'नकदी रहित उपचार', documents_json: docs, helpline: '14555', official_url: 'https://example.org/pmjay', source_url: null },
  { id: 'sch_ka', code: 'ARK_KA', name_en: 'Arogya Karnataka', name_hi: 'आरोग्य कर्नाटक', level: 'state', state_code: 'KA', description_en: 'Karnataka state health cover', description_hi: 'कर्नाटक स्वास्थ्य योजना', eligibility_en: 'Karnataka residents', eligibility_hi: 'कर्नाटक निवासी', coverage_en: 'Treatment at network hospitals', coverage_hi: 'नेटवर्क अस्पतालों में उपचार', documents_json: docs, helpline: null, official_url: null, source_url: null },
];
const STATE_SCHEMES = [
  { id: 'sch_aarogyasri_ts', code: 'AAROGYASRI_TS', name_en: 'Aarogyasri Health Care Scheme (Telangana)', name_hi: 'आरोग्यश्री स्वास्थ्य देखभाल योजना (तेलंगाना)', level: 'state', state_code: 'TS', description_en: 'Telangana cashless scheme', description_hi: 'तेलंगाना नकदी-रहित योजना', eligibility_en: 'White card families in Telangana', eligibility_hi: 'तेलंगाना के श्वेत कार्ड परिवार', coverage_en: 'Cashless cover', coverage_hi: 'नकदी-रहित कवर', documents_json: docs, helpline: '14555', official_url: null, source_url: null },
];
const FACILITIES = [
  { id: 'fac-ka', name_en: 'Bengaluru General Hospital', name_hi: 'बेंगलुरु सामान्य अस्पताल', facility_type: 'hospital', state_code: 'KA', state_name_en: 'Karnataka', state_name_hi: 'कर्नाटक', district: 'Bengaluru Urban', city: 'Bengaluru', address_en: 'MG Road', address_hi: 'एमजी रोड', phone: '0801234567', helpline: null, latitude: 12.97, longitude: 77.59, scheme_codes_json: '["ARK_KA","PMJAY"]', documents_json: docs, is_24x7: 1, cashless: 1, official_url: null, source_url: null },
  { id: 'fac-cg', name_en: 'Raipur District Hospital', name_hi: 'रायपुर जिला अस्पताल', facility_type: 'hospital', state_code: 'CG', state_name_en: 'Chhattisgarh', state_name_hi: 'छत्तीसगढ़', district: 'Raipur', city: 'Raipur', address_en: 'Civil Lines', address_hi: 'सिविल लाइंस', phone: null, helpline: null, latitude: null, longitude: null, scheme_codes_json: '["PMJAY"]', documents_json: docs, is_24x7: 0, cashless: 1, official_url: null, source_url: null },
  { id: 'fac-ts', name_en: 'Gandhi Hospital, Secunderabad', name_hi: 'गांधी अस्पताल, सिकंदराबाद', facility_type: 'hospital', state_code: 'TS', state_name_en: 'Telangana', state_name_hi: 'तेलंगाना', district: 'Hyderabad', city: 'Secunderabad', address_en: 'Secunderabad', address_hi: 'सिकंदराबाद', phone: null, helpline: '108', latitude: null, longitude: null, scheme_codes_json: '["AAROGYASRI_TS","CGHS"]', documents_json: docs, is_24x7: 0, cashless: 1, official_url: null, source_url: null },
  { id: 'fac-up', name_en: 'Jan Aushadhi Kendra', name_hi: 'जन औषधि केंद्र', facility_type: 'jan_aushadhi', state_code: 'UP', state_name_en: 'Uttar Pradesh', state_name_hi: 'उत्तर प्रदेश', district: 'Lucknow', city: 'Lucknow', address_en: 'Hazratganj', address_hi: 'हजरतगंज', phone: null, helpline: null, latitude: null, longitude: null, scheme_codes_json: '[]', documents_json: '[]', is_24x7: 0, cashless: 0, official_url: null, source_url: null },
];

/**
 * Dummy credentials for the tests. They are assembled at runtime on purpose:
 * the repository's secret scanner (scripts/secret_scan.mjs) must keep flagging
 * any hardcoded `GROQ_API_KEY = "…"` shape, so the test file must never contain
 * one. These strings are not secrets — they only prove the Worker does not echo
 * configured keys back — and they cannot match a provider key format.
 */
const dummyKey = (...parts) => `test-${parts.join('-')}-not-a-real-key`;
const GROQ_KEY = dummyKey('groq', 'fixture');
const GEMINI_KEY = dummyKey('gemini', 'fixture');
const OPENROUTER_KEY = dummyKey('openrouter', 'fixture');

/** Real schema + the fixture rows, executed by SQLite. */
function makeEnv(keys = {}) {
  const db = openDatabase();
  for (const row of [...SCHEMES, ...STATE_SCHEMES]) insertRow(db, 'schemes', row);
  for (const row of FACILITIES) insertRow(db, 'facilities', row);
  return { DB: d1(db), APP_NAME: 'Test Medize', ...keys };
}
const request = (path, options = {}) => callWorker(options.env ?? makeEnv(), path, options);
const payload = async (response) => response.json();

test('GET /api/health returns D1 counts and provider-presence booleans only', async () => {
  const env = makeEnv({ GROQ_API_KEY: GROQ_KEY, GEMINI_API_KEY: '', OPENROUTER_API_KEY: OPENROUTER_KEY });
  const response = await request('/api/health', { env });
  const body = await payload(response);
  assert.equal(response.status, 200);
  assert.equal(body.status, 'ok');
  assert.equal(body.db, 'ready');
  assert.deepEqual(body.counts, { schemes: 3, facilities: 4, states: 4 });
  assert.deepEqual(body.providers, { groq: true, gemini: false, openrouter: true });
  assert.ok(!JSON.stringify(body).includes(GROQ_KEY), 'the configured key value must never be echoed');
});

test('GET /api/health reports degraded when D1 is unavailable', async () => {
  const broken = { DB: { prepare() { throw new Error('no database'); } } };
  const response = await request('/api/health', { env: broken });
  const body = await payload(response);
  assert.equal(response.status, 503);
  assert.equal(body.db, 'unavailable');
  assert.equal(body.status, 'degraded');
});

test('GET /api/states returns state names and facility/scheme counts', async () => {
  const body = await payload(await request('/api/states'));
  assert.deepEqual(body.items.map((item) => item.code), ['CG', 'KA', 'TS', 'UP']);
  assert.deepEqual(body.items[1], { code: 'KA', nameEn: 'Karnataka', nameHi: 'कर्नाटक', facilityCount: 1, schemeCount: 1 });
});

test('GET /api/schemes supports state, level, category and q filters with camelCase mapping', async () => {
  const all = await payload(await request('/api/schemes'));
  assert.equal(all.items.length, 3);
  assert.deepEqual(all.items[0].documents, JSON.parse(docs));
  assert.equal(all.items[0].nameEn, 'Ayushman Bharat PM-JAY');
  assert.equal((await payload(await request('/api/schemes?state=KA'))).items[0].code, 'ARK_KA');
  assert.equal((await payload(await request('/api/schemes?level=central'))).items[0].code, 'PMJAY');
  assert.equal((await payload(await request('/api/schemes?category=state'))).items.length, 2);
  const q = (await payload(await request('/api/schemes?q=Arogya'))).items.map((item) => item.code);
  assert.ok(q.includes('ARK_KA') && q.includes('AAROGYASRI_TS'), 'Arogya matches both state schemes');
});

test('GET /api/facilities filters and paginates, parses JSON arrays and normalizes hospital alias', async () => {
  const all = await payload(await request('/api/facilities?limit=1&offset=0'));
  assert.equal(all.total, 4);
  assert.equal(all.items.length, 1);
  assert.equal(all.items[0].id, 'fac-ka');
  assert.equal(all.items[0].facilityType, 'hospital');
  assert.deepEqual(all.items[0].schemeCodes, ['ARK_KA', 'PMJAY']);
  assert.deepEqual(all.items[0].documents, JSON.parse(docs));
  assert.equal((await payload(await request('/api/facilities?state=KA&type=empanelled_hospital'))).total, 1);
  assert.equal((await payload(await request('/api/facilities?type=jan_aushadhi'))).items[0].id, 'fac-up');
  assert.equal((await payload(await request('/api/facilities?scheme=PMJAY'))).total, 2);
  assert.equal((await payload(await request('/api/facilities?state=KL'))).total, 0);
  assert.equal((await payload(await request('/api/facilities?q=Lucknow'))).items[0].id, 'fac-up');
});

test('GET /api/facilities?level=state returns only facilities linked to a state-level scheme', async () => {
  const state = await payload(await request('/api/facilities?level=state'));
  // ORDER BY facility_type, name_en → the two empanelled hospitals.
  assert.deepEqual([...state.items.map((item) => item.id)].sort(), ['fac-ka', 'fac-ts']);
  const central = await payload(await request('/api/facilities?level=central'));
  // Only facilities linked to a scheme whose level really is `central` (PMJAY here).
  assert.deepEqual([...central.items.map((item) => item.id)].sort(), ['fac-cg', 'fac-ka']);
  const bad = await request('/api/facilities?level=district');
  assert.equal(bad.status, 400);
  assert.equal((await payload(bad)).code, 'invalid_level');
});

test('single item routes return full records and JSON 404 errors', async () => {
  assert.equal((await payload(await request('/api/schemes/PMJAY'))).nameEn, 'Ayushman Bharat PM-JAY');
  assert.equal((await payload(await request('/api/schemes/ARK_KA'))).code, 'ARK_KA');
  assert.equal((await payload(await request('/api/facilities/fac-ka'))).addressEn, 'MG Road');
  for (const path of ['/api/schemes/missing', '/api/facilities/missing']) {
    const response = await request(path);
    assert.equal(response.status, 404);
    assert.deepEqual(await payload(response), { error: path.includes('schemes') ? 'Scheme not found' : 'Facility not found', code: 'not_found' });
  }
});

test('OPTIONS and API errors include CORS and clean JSON responses', async () => {
  const preflight = await request('/api/health', { method: 'OPTIONS' });
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers.get('access-control-allow-origin'), '*');
  const badMethod = await request('/api/health', { method: 'DELETE' });
  assert.equal(badMethod.status, 405);
  assert.equal((await payload(badMethod)).code, 'method_not_allowed');
  const badType = await request('/api/facilities?type=unknown');
  assert.equal(badType.status, 400);
  const badBody = await request('/api/assist', { method: 'POST', body: '{' });
  assert.equal(badBody.status, 400);
  assert.equal(badBody.headers.get('access-control-allow-origin'), '*');
});

test('POST /api/assist fails over in provider priority order and returns bilingual output', async (t) => {
  const originalFetch = globalThis.fetch;
  t.after(() => { globalThis.fetch = originalFetch; });
  const tried = [];
  globalThis.fetch = async (url) => {
    tried.push(new URL(url).hostname);
    if (tried.length === 1) return new Response('busy', { status: 429 });
    if (tried.length === 2) return new Response('unavailable', { status: 503 });
    return Response.json({ choices: [{ message: { content: JSON.stringify({ answerEn: 'Bring Aadhaar.', answerHi: 'आधार लाएँ।' }) } }] });
  };
  const body = await payload(await request('/api/assist', {
    method: 'POST', body: { query: 'What documents are needed?', state: 'KA', schemeCode: 'ARK_KA', lang: 'hi' },
    env: makeEnv({ GROQ_API_KEY: GROQ_KEY, GEMINI_API_KEY: GEMINI_KEY, OPENROUTER_API_KEY: OPENROUTER_KEY }),
  }));
  assert.deepEqual(tried, ['api.groq.com', 'generativelanguage.googleapis.com', 'openrouter.ai']);
  assert.equal(body.answerEn, 'Bring Aadhaar.');
  assert.equal(body.answerHi, 'आधार लाएँ।');
  assert.equal(body.providerUsed, 'openrouter');
  assert.equal(body.fallbackUsed, false);
  assert.deepEqual(body.matchedSchemes, ['ARK_KA']);
  assert.deepEqual(body.matchedFacilities, ['fac-ka']);
});

test('POST /api/assist uses deterministic grounded offline guidance when providers are absent or fail', async (t) => {
  const absent = await payload(await request('/api/assist', {
    method: 'POST', body: { query: 'documents', schemeCode: 'ARK_KA', state: 'KA' }, env: makeEnv(),
  }));
  assert.equal(absent.providerUsed, null);
  assert.equal(absent.fallbackUsed, true);
  assert.match(absent.answerEn, /Karnataka residents/);
  assert.match(absent.answerEn, /Aadhaar card/);
  assert.match(absent.answerHi, /आधार कार्ड/);

  const originalFetch = globalThis.fetch;
  t.after(() => { globalThis.fetch = originalFetch; });
  const order = [];
  globalThis.fetch = async (url) => { order.push(new URL(url).hostname); return new Response('failed', { status: 500 }); };
  const failed = await payload(await request('/api/assist', {
    method: 'POST', body: { query: 'eligibility', schemeCode: 'ARK_KA', state: 'KA' },
    env: makeEnv({ GROQ_API_KEY: GROQ_KEY, GEMINI_API_KEY: GEMINI_KEY, OPENROUTER_API_KEY: OPENROUTER_KEY }),
  }));
  assert.deepEqual(order, ['api.groq.com', 'generativelanguage.googleapis.com', 'openrouter.ai']);
  assert.equal(failed.fallbackUsed, true);
  assert.match(failed.answerEn, /Karnataka residents/);
});

test('assist grounds natural-language questions on keywords instead of the whole sentence', async () => {
  const body = await payload(await request('/api/assist', {
    method: 'POST', body: { query: 'What documents are needed for Arogya Karnataka?' },
  }));
  assert.deepEqual(body.matchedSchemes, ['ARK_KA']);
  assert.match(body.answerEn, /Arogya Karnataka/);
});

test('assist relaxes to the structured filters when no keyword matches the catalog', async () => {
  const body = await payload(await request('/api/assist', {
    method: 'POST', body: { query: 'my back hurts badly', state: 'KA' },
  }));
  assert.deepEqual(body.matchedSchemes, ['PMJAY', 'ARK_KA']);
  assert.deepEqual(body.matchedFacilities, ['fac-ka']);
});

test('assist never returns an arbitrary catalog slice when there is no context and no keyword match', async () => {
  const body = await payload(await request('/api/assist', { method: 'POST', body: { query: 'zzqx lorem' } }));
  assert.deepEqual(body.matchedSchemes, []);
  assert.deepEqual(body.matchedFacilities, []);
  assert.equal(body.fallbackUsed, true);
  assert.match(body.answerEn, /No matching scheme record/);
});

test('assist validates context fields and treats empty strings as no filter', async () => {
  const wrongType = await request('/api/assist', { method: 'POST', body: { query: 'help', schemeCode: 42 } });
  assert.equal(wrongType.status, 400);
  assert.equal((await payload(wrongType)).code, 'invalid_context');
  const empty = await payload(await request('/api/assist', {
    method: 'POST', body: { query: 'Ayushman', state: '', type: '', schemeCode: '' },
  }));
  assert.ok(empty.matchedSchemes.includes('PMJAY'));
});

test('assist rejects invalid language and emits no configured secret values', async () => {
  const env = makeEnv({ GROQ_API_KEY: GROQ_KEY });
  const response = await request('/api/assist', { method: 'POST', body: { query: 'help', lang: 'fr' }, env });
  assert.equal(response.status, 400);
  const health = await payload(await request('/api/health', { env }));
  assert.equal(JSON.stringify(health).includes(GROQ_KEY), false);
});

test('P3: "State Schemes" scope answers with the active state\'s own scheme, not a central one', async () => {
  const body = await payload(await request('/api/assist', {
    method: 'POST',
    body: { query: 'What documents do I need for Aarogyasri?', state: 'TS', schemeScope: 'state', lang: 'en' },
  }));
  assert.equal(body.matchedSchemes[0], 'AAROGYASRI_TS', 'the Telangana scheme must lead the answer');
  assert.ok(body.matchedSchemes.includes('AAROGYASRI_TS'));
  assert.match(body.answerEn, /Telangana/);
  assert.doesNotMatch(body.answerEn, /Central Government Health Scheme/, 'must not answer CGHS for a state-scheme query');

  // Without the scope marker the named scheme still wins over CGHS.
  const named = await payload(await request('/api/assist', {
    method: 'POST',
    body: { query: 'Aarogyasri eligibility', lang: 'en' },
  }));
  assert.equal(named.matchedSchemes[0], 'AAROGYASRI_TS');
});

test('P3: a scheme from another state never borrows a facility from a different state', async () => {
  // Kerala (KL) has no fixture rows: the answer must say so instead of naming a
  // Telangana/Karnataka hospital.
  const body = await payload(await request('/api/assist', {
    method: 'POST',
    body: { query: 'ECHS empanelled hospital nearby', state: 'KL', schemeCode: 'ECHS', lang: 'en' },
  }));
  assert.deepEqual(body.matchedFacilities, [], 'no facility may be substituted from another state');
  assert.match(body.answerEn, /104|108|official portal/, 'the answer points at a helpline/portal instead');
  assert.doesNotMatch(body.answerEn, /Gandhi Hospital|Bengaluru General/);
  assert.doesNotMatch(body.answerHi, /गांधी अस्पताल|बेंगलुरु सामान्य अस्पताल/);

  // A Telangana request resolves within Telangana (the fixture links fac-ts to CGHS).
  const ts = await payload(await request('/api/assist', {
    method: 'POST',
    body: { query: 'CGHS hospital', state: 'TS', schemeCode: 'CGHS', lang: 'en' },
  }));
  assert.deepEqual(ts.matchedFacilities, ['fac-ts']);
  assert.match(ts.answerEn, /Gandhi Hospital/);
  assert.doesNotMatch(ts.answerEn, /Bengaluru General/);
});

test('P0: answers never quote a phone number the catalog does not hold', async (t) => {
  const originalFetch = globalThis.fetch;
  t.after(() => { globalThis.fetch = originalFetch; });
  globalThis.fetch = async () => Response.json({
    choices: [{ message: { content: JSON.stringify({
      answerEn: 'Call Victoria Hospital on 080-41234567 or 9876543210 for help. Ambulance: 108.',
      answerHi: 'विक्टोरिया अस्पताल 080-41234567 पर कॉल करें। एम्बुलेंस: 108।',
    }) } }],
  });
  const body = await payload(await request('/api/assist', {
    method: 'POST',
    body: { query: 'documents for Ayushman Bharat', state: 'KA', lang: 'en' },
    env: makeEnv({ GROQ_API_KEY: GROQ_KEY }),
  }));
  assert.equal(body.providerUsed, 'groq');
  assert.doesNotMatch(body.answerEn, /080-41234567|9876543210/, 'invented numbers must be scrubbed');
  assert.doesNotMatch(body.answerHi, /080-41234567/);
  assert.match(body.answerEn, /108/, 'verified emergency numbers stay untouched');
});

test('catalogue-only assistance never sends a question to configured providers', async (t) => {
  const send = t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 503 }));
  const env = makeEnv({ GROQ_API_KEY: GROQ_KEY });
  const response = await request('/api/assist', {
    method: 'POST',
    body: { query: 'What documents are needed?', schemeCode: 'ARK_KA', allowExternal: false },
    env,
  });
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.equal((await payload(response)).providerUsed, null);
  assert.equal(send.mock.callCount(), 0);

  const invalid = await request('/api/assist', {
    method: 'POST', body: { query: 'What documents are needed?', allowExternal: 'false' }, env,
  });
  assert.equal(invalid.status, 400);
  assert.equal(send.mock.callCount(), 0);
});

test('the assistant enforces a configured rate limit and bounds JSON request size', async () => {
  const env = makeEnv({ ASSIST_LIMIT: { limit: async () => ({ success: false }) } });
  const limited = await request('/api/assist', { method: 'POST', body: { query: 'documents' }, env });
  assert.equal(limited.status, 429);
  const oversized = await request('/api/assist', { method: 'POST', body: { query: 'x'.repeat(18000) } });
  assert.equal(oversized.status, 400);
});
