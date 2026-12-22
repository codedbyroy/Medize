import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { loadTsModule, ROOT } from './helpers/bundle.mjs';

const filters = loadTsModule('src/lib/filters.ts');
const api = loadTsModule('src/lib/api.ts');
const strings = loadTsModule('src/i18n/strings.ts');
const catalog = loadTsModule('src/data/catalog.ts');
const read = (file) => readFileSync(path.join(ROOT, file), 'utf8');

const scheme = (overrides) => ({
  id: 'x', code: 'PMJAY', nameEn: 'Ayushman Bharat', nameHi: 'आयुष्मान', level: 'central', stateCode: null,
  descriptionEn: '', descriptionHi: '', eligibilityEn: '', eligibilityHi: '', coverageEn: '', coverageHi: '',
  documents: [], helpline: null, officialUrl: null, sourceUrl: null, ...overrides,
});
const facility = (overrides) => ({
  id: 'f', nameEn: 'Hospital', nameHi: 'अस्पताल', facilityType: 'hospital', stateCode: 'KA', stateNameEn: 'Karnataka',
  stateNameHi: 'कर्नाटक', district: null, city: 'Bengaluru', addressEn: 'MG Road', addressHi: 'एमजी रोड', phone: null,
  helpline: null, latitude: null, longitude: null, schemeCodes: [], documents: [], is24x7: false, cashless: false,
  officialUrl: null, sourceUrl: null, ...overrides,
});

test('URL filters round-trip and invalid codes never reach the API', () => {
  const f = { state: 'MH', type: 'hospital', scheme: 'PMJAY', q: 'Pune & care', lang: 'hi' };
  assert.deepEqual(filters.parseFilters('?' + filters.serializeFilters(f)), f);
  assert.deepEqual(filters.parseFilters('?state=kа&type=dentist&scheme=x y&lang=fr'), {
    state: '', type: '', scheme: '', q: '', lang: 'en',
  });
  assert.equal(filters.serializeFilters({ state: '', type: '', scheme: 'STATE', q: '', lang: 'en' }), 'scheme=STATE&lang=en');
});

test('"State Schemes" (STATE) pill selects level=state schemes and never a literal STATE code', () => {
  const f = filters.parseFilters('?scheme=STATE');
  const defined = (params) => Object.fromEntries(Object.entries(params).filter(([, value]) => value !== undefined));
  assert.deepEqual(defined(filters.facilityApiParams(f, 50, 0)), { limit: 50, offset: 0, level: 'state' });
  assert.equal(filters.schemeCodeOf(f), undefined);
  const central = scheme({ code: 'PMJAY' });
  const state = scheme({ code: 'ARK_KA', level: 'state', stateCode: 'KA', nameEn: 'Arogya Karnataka' });
  assert.equal(filters.schemeMatches(central, f), false);
  assert.equal(filters.schemeMatches(state, f), true);
});

test('State Schemes filter keeps facilities linked to state schemes (offline rules)', () => {
  const stateCodes = new Set(['ARK_KA']);
  const f = filters.parseFilters('?scheme=STATE');
  assert.equal(filters.facilityMatches(facility({ schemeCodes: ['ARK_KA', 'PMJAY'] }), f, stateCodes), true);
  assert.equal(filters.facilityMatches(facility({ schemeCodes: ['PMJAY'] }), f, stateCodes), false);
  assert.equal(filters.facilityMatches(facility({ schemeCodes: [] }), f, stateCodes), false);
  // A literal 'STATE' code in schemeCodes must not count.
  assert.equal(filters.facilityMatches(facility({ schemeCodes: ['STATE'] }), f, stateCodes), false);
});

test('central scheme filter and state filter behave as the API does', () => {
  const stateCodes = new Set();
  const f = filters.parseFilters('?state=KA&scheme=PMJAY');
  assert.equal(filters.facilityMatches(facility({ schemeCodes: ['PMJAY'] }), f, stateCodes), true);
  assert.equal(filters.facilityMatches(facility({ stateCode: 'MH', schemeCodes: ['PMJAY'] }), f, stateCodes), false);
  // Central schemes show everywhere; state schemes only in their own state.
  const ka = scheme({ code: 'ARK_KA', level: 'state', stateCode: 'KA' });
  assert.equal(filters.schemeMatches(ka, filters.parseFilters('?state=KA')), true);
  assert.equal(filters.schemeMatches(ka, filters.parseFilters('?state=MH')), false);
  assert.equal(filters.schemeMatches(scheme({}), filters.parseFilters('?state=MH')), true);
});

test('assist request body matches the Worker contract and omits empty context', () => {
  const body = api.buildAssistRequest({ question: '  Documents?  ', lang: 'hi', state: '', type: '', schemeCode: 'ARK_KA' });
  assert.deepEqual(body, { query: 'Documents?', lang: 'hi', schemeCode: 'ARK_KA' });
  assert.equal('messages' in body, false);
  assert.deepEqual(api.buildAssistRequest({ question: 'x', lang: 'en', state: 'KA' }), { query: 'x', lang: 'en', state: 'KA' });
});

test('query strings drop empty values', () => {
  assert.equal(api.withQuery('/api/facilities', { state: '', type: undefined, limit: 50, q: 'a b' }), '/api/facilities?limit=50&q=a+b');
  assert.equal(api.withQuery('/api/health', {}), '/api/health');
});

test('English and Hindi dictionaries have identical keys and Hindi is Devanagari', () => {
  const en = strings.ui.en;
  const hi = strings.ui.hi;
  assert.deepEqual(Object.keys(hi).sort(), Object.keys(en).sort());
  for (const key of ['stateSchemes', 'levelState', 'levelCentral', 'india', 'ask', 'check', 'docs', 'aiDisclaimer', 'disclaimer']) {
    assert.match(hi[key], /[\u0900-\u097F]/, `hi.${key} should be Devanagari`);
  }
  assert.equal(en.stateSchemes, 'State Schemes');
  assert.equal(en.levelState, 'State scheme');
  assert.equal(en.levelCentral, 'Health scheme');
  assert.match(en.disclaimer, /Advice is informational/);
  assert.match(strings.ui.hi.disclaimer, /सूचना/);
  assert.equal(strings.facilityTypeLabel('blood_bank', 'en'), 'Blood bank');
  assert.equal(strings.facilityTypeLabel('blood_bank', 'hi'), 'रक्त बैंक');
  assert.equal(strings.facilityTypeLabel('jan_aushadhi', 'hi', 'long'), 'जन औषधि केंद्र');
});

test('offline catalogue covers every state, all four facility types and both scheme levels', () => {
  const states = new Set(catalog.fallbackFacilities.map((f) => f.stateCode));
  assert.ok(catalog.fallbackStates.length >= 25, 'fallback states');
  for (const state of catalog.fallbackStates) assert.ok(states.has(state.code), `no facility for ${state.code}`);
  for (const type of ['hospital', 'jan_aushadhi', 'blood_bank', 'helpline']) {
    assert.ok(catalog.fallbackFacilities.some((f) => f.facilityType === type), `missing type ${type}`);
  }
  assert.ok(catalog.fallbackSchemes.some((s) => s.level === 'central'));
  assert.ok(catalog.fallbackSchemes.filter((s) => s.level === 'state').length >= 12);
  const offlineStateLinked = catalog.fallbackFacilities.filter((f) => f.schemeCodes.some((c) => filters.stateSchemeCodes(catalog.fallbackSchemes).has(c)));
  assert.ok(offlineStateLinked.length >= 10, 'state-scheme-linked facilities in fallback');
});

test('contrast: every text/surface pair in the Slate-Amber palette passes WCAG AA (4.5:1)', () => {
  const css = read('src/styles.css');
  const root = css.match(/:root\s*\{([^}]*)\}/)[1];
  const token = (name) => {
    const match = root.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})`));
    assert.ok(match, `token --${name} must be a 6-digit hex colour`);
    return match[1];
  };
  const luminance = (hex) => {
    const channels = hex.slice(1).match(/../g).map((v) => parseInt(v, 16) / 255)
      .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
  };
  const ratio = (a, b) => {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
  };
  const pairs = [
    ['text', 'bg'], ['text', 'surface'], ['text', 'surface-2'],
    ['muted', 'bg'], ['muted', 'surface'], ['muted', 'surface-2'],
    ['subtle', 'surface'], ['subtle', 'bg'],
    ['accent', 'bg'], ['accent', 'surface'],
    ['on-accent', 'accent-solid'],
  ];
  for (const [fg, bg] of pairs) {
    const value = ratio(token(fg), token(bg));
    assert.ok(value >= 4.5, `--${fg} on --${bg} is ${value.toFixed(2)}:1`);
  }
  assert.ok(/input::placeholder\s*\{\s*color:\s*var\(--subtle\)/.test(css), 'placeholders use the subtle token');
  // A primary link inside the dialog keeps --on-accent text (WCAG AA pair above).
  assert.match(css, /\.dialog a\.cta \{ color: var\(--on-accent\); \}/);
});

test('App wiring: assist payload, STATE filter, URL sync and modal assist are present', () => {
  const app = read('src/App.tsx');
  assert.match(app, /buildAssistRequest\(/);
  assert.match(app, /askAssist\(request/);
  assert.match(app, /facilityApiParams\(/);
  assert.match(app, /STATE_SCHEME_FILTER/);
  assert.match(app, /history\.replaceState/);
  assert.doesNotMatch(app, /messages:/, 'App must not send the retired chat payload');
  assert.doesNotMatch(app, /'STATE'\)\s*\?/, 'App must not check a literal STATE scheme code');
  assert.match(read('src/components/DetailsDialog.tsx'), /aria-modal="true"/);
  assert.match(read('src/components/DetailsDialog.tsx'), /origin="modal"/);
  assert.match(read('src/components/DetailsDialog.tsx'), /localStorage\.setItem/);
});

test('reference cards: category, title, details and one call to action', () => {
  const app = read('src/App.tsx');
  const cards = [...app.matchAll(/<article className="card"[\s\S]*?<\/article>/g)].map((m) => m[0]);
  assert.equal(cards.length, 2, 'facility and scheme cards');
  for (const card of cards) {
    assert.match(card, /<h3>/);
    assert.match(card, /<header className="card-header">/);
    assert.match(card, /className="card-category"/);
    assert.match(card, /<div className="card-body">/);
    assert.match(card, /<footer className="card-footer">/);
    // Exactly one actionable element per card (a <button> or the CardAction CTA).
    const actions = (card.match(/<button/g) || []).length + (card.match(/<CardAction/g) || []).length;
    assert.equal(actions, 1, 'exactly one CTA');
  }
  // P6: a helpline card dials its verified number directly.
  assert.match(app, /facility\.facilityType === 'helpline' && number/);
  assert.match(app, /href=\{`tel:\$\{number\}`\}/);
});

test('P9: Hindi city names and the language group label are translated', () => {
  assert.equal(strings.cityLabel('Mumbai', 'hi'), 'मुंबई');
  assert.equal(strings.cityLabel('Pune', 'hi'), 'पुणे');
  assert.equal(strings.cityLabel('Nagpur', 'hi'), 'नागपुर');
  assert.equal(strings.cityLabel('Bengaluru', 'hi'), 'बेंगलुरु');
  assert.equal(strings.cityLabel('Mumbai', 'en'), 'Mumbai');
  assert.equal(strings.cityLabel(null, 'hi'), '');
  assert.equal(strings.hasLatinScript(strings.cityLabel('Thiruvananthapuram', 'hi')), false);
  assert.equal(strings.ui.hi.languageGroup, 'भाषा');
  const app = read('src/App.tsx');
  assert.doesNotMatch(app, /aria-label="Language"/, 'the language group label must follow the UI language');
  assert.match(app, /aria-label=\{t\.languageGroup\}/);
  assert.match(app, /cityLabel\(facility\.city, lang\)/);
  // Every seeded city used by the catalog has a Devanagari Hindi name.
  const cities = new Set(catalog.fallbackFacilities.map((f) => f.city).filter(Boolean));
  for (const city of cities) {
    const label = strings.cityLabel(city, 'hi');
    assert.equal(strings.hasLatinScript(label), false, `city ${city} is not translated for Hindi (${label})`);
  }
});

test('P0/P7: details dialog offers a verified call link and a safe maps search, never a synthetic phone', () => {
  const dialog = read('src/components/DetailsDialog.tsx');
  const links = loadTsModule('src/lib/links.ts');
  assert.match(dialog, /callableNumber/);
  assert.match(dialog, /mapsSearchUrl/);
  assert.match(dialog, /tel:\$\{callNumber\}/);
  assert.match(dialog, /target="_blank" rel="noreferrer"/);
  assert.match(dialog, /confirmTimings/, 'unverified opening hours must ask for confirmation');
  const url = links.mapsSearchUrl({ nameEn: 'Victoria Hospital, Bengaluru', city: 'Bengaluru', district: null, stateNameEn: 'Karnataka' });
  assert.match(url, /^https:\/\/www\.google\.com\/maps\/search\/\?api=1&query=/);
  assert.equal(decodeURIComponent(url.split('query=')[1]), 'Victoria Hospital, Bengaluru, Bengaluru, Karnataka');
  // A helpline number is dialable even when `phone` is null; an unpublished phone is not invented.
  assert.equal(links.callableNumber({ phone: null, helpline: '108' }), '108');
  assert.equal(links.callableNumber({ phone: '0471-2528300', helpline: '108' }), '108');
  assert.equal(links.callableNumber({ phone: '0471-2528300', helpline: null }), '0471-2528300');
  assert.equal(links.callableNumber({ phone: null, helpline: null }), null);
  // No seeded non-helpline row invents a number.
  for (const facility of catalog.fallbackFacilities) {
    if (facility.phone) assert.match(facility.phone, /^0\d{2,4}-\d{6,8}$/, `${facility.id} has a synthetic phone`);
  }
});

test('P3: the state scope and the active state reach /api/assist from both entry points', () => {
  const app = read('src/App.tsx');
  const stateScope = filters.schemeScopeOf({ state: 'TS', type: '', scheme: 'STATE', q: '', lang: 'en' });
  assert.equal(stateScope, 'state');
  assert.equal(filters.schemeScopeOf({ state: 'TS', type: '', scheme: '', q: '', lang: 'en' }), undefined);
  assert.equal(filters.schemeCodeOf({ state: 'TS', type: '', scheme: 'STATE', q: '', lang: 'en' }), undefined);
  // askFromBar sends the STATE scope…
  assert.match(app, /schemeScope: schemeScopeOf\(filters\)/);
  // …and the modal keeps the active state filter, even for a national scheme.
  assert.match(app, /const activeState = filters\.state \|\| undefined;/);
  assert.match(app, /state: activeState \?\? item\.stateCode/);
  assert.match(app, /state: activeState \?\? item\.stateCode \?\? undefined/);
});

test('P8: the offline fallback carries every state\'s own emergency helplines', () => {
  for (const state of catalog.fallbackStates) {
    const helplines = catalog.fallbackFacilities.filter((f) => f.stateCode === state.code && f.facilityType === 'helpline');
    assert.ok(helplines.length >= 2, `${state.code} is missing its 108 / 104 helplines offline`);
    const numbers = helplines.map((f) => f.helpline);
    assert.ok(numbers.includes('108'), `${state.code} has no 108 offline`);
    assert.ok(numbers.includes('104'), `${state.code} has no 104 offline`);
  }
  // Offline filtering mirrors the API: ?state=BR&type=helpline returns Bihar rows.
  const stateCodes = filters.stateSchemeCodes(catalog.fallbackSchemes);
  const biharOffline = catalog.fallbackFacilities.filter((f) =>
    filters.facilityMatches(f, filters.parseFilters('?state=BR&type=helpline'), stateCodes));
  assert.ok(biharOffline.length >= 2, 'offline ?state=BR&type=helpline must return Bihar helplines');
  assert.ok(biharOffline.every((f) => f.stateCode === 'BR' && f.facilityType === 'helpline'));
  assert.ok(biharOffline.some((f) => f.helpline === '108'));
});
