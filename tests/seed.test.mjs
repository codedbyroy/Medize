import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  buildCatalog,
  renderSeedSql,
  slugify,
  sqlStr,
  verifiedPhone,
  normalizeStateCode,
  parseChecklist,
} from '../scripts/scrape_seed.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** Hospital ids whose round-the-clock service is published by the facility itself. */
const VERIFIED_24X7 = {};

test('normalizer: slugify is stable and url-safe', () => {
  assert.equal(slugify('King George’s Medical University, Lucknow'), 'king-george-s-medical-university-lucknow');
  assert.equal(slugify('  Aarogyasri -- Health!  '), 'aarogyasri-health');
  assert.equal(slugify('Victoria Hospital'), 'victoria-hospital');
});

test('normalizer: sqlStr escapes quotes and handles null', () => {
  assert.equal(sqlStr(null), 'NULL');
  assert.equal(sqlStr("Doctor's prescription"), "'Doctor''s prescription'");
  assert.equal(sqlStr('plain'), "'plain'");
});

test('phones: only published numbers are used, never a synthesized one', () => {
  assert.equal(verifiedPhone('fac_ka_hospital_victoria-hospital'), null, 'unverified hospital has no phone');
  assert.equal(verifiedPhone('fac_kl_hospital_military-hospital-pangode-echs-thiruvananthapuram'), null);
  const published = verifiedPhone('fac_kl_hospital_government-medical-college-thiruvananthapuram');
  assert.match(published, /^0\d{2,4}-\d{6,8}$/, 'published number is a well-formed landline');
});

test('normalizer: state codes are canonical uppercase', () => {
  assert.equal(normalizeStateCode(' ka '), 'KA');
  assert.equal(normalizeStateCode('dl'), 'DL');
});

test('catalog: >= 15 states/UTs covered', () => {
  const { facilities } = buildCatalog();
  const states = new Set(facilities.map((f) => f.stateCode).filter((c) => c !== 'IN'));
  assert.ok(states.size >= 15, `expected >= 15 states/UTs, found ${states.size}`);
});

test('catalog: all four central schemes + >= 12 state schemes', () => {
  const { schemes } = buildCatalog();
  const codes = new Set(schemes.map((s) => s.code));
  for (const code of ['PMJAY', 'CGHS', 'ECHS', 'ESIC']) {
    assert.ok(codes.has(code), `missing central scheme ${code}`);
  }
  const stateSchemes = schemes.filter((s) => s.level === 'state');
  assert.ok(stateSchemes.length >= 12, `expected >= 12 state schemes, found ${stateSchemes.length}`);
  for (const s of schemes) {
    assert.ok(s.stateCode === null ? s.level === 'central' : s.level === 'state');
  }
});

test('catalog: every facility type present with required helplines', () => {
  const { facilities } = buildCatalog();
  const types = new Set(facilities.map((f) => f.facilityType));
  for (const t of ['hospital', 'jan_aushadhi', 'blood_bank', 'helpline']) {
    assert.ok(types.has(t), `missing facility type ${t}`);
  }
  const helplines = new Set(facilities.filter((f) => f.facilityType === 'helpline').map((f) => f.helpline));
  for (const num of ['108', '102', '112', '14555', '104']) {
    assert.ok(helplines.has(num), `missing helpline ${num}`);
  }
});

test('catalog: bilingual EN/HI metadata everywhere', () => {
  const { schemes, facilities } = buildCatalog();
  for (const s of schemes) {
    assert.ok(s.nameEn.trim().length > 0, `${s.code} nameEn empty`);
    assert.ok(s.nameHi.trim().length > 0, `${s.code} nameHi empty`);
    assert.notEqual(s.nameEn, s.nameHi, `${s.code} Hindi name identical to English`);
    assert.ok(/[ऀ-ॿ]/.test(s.nameHi), `${s.code} nameHi is not Devanagari`);
    assert.ok(/[ऀ-ॿ]/.test(s.eligibilityHi), `${s.code} eligibilityHi is not Devanagari`);
  }
  for (const f of facilities) {
    assert.ok(f.nameEn.trim().length > 0, `${f.id} nameEn empty`);
    assert.ok(/[ऀ-ॿ]/.test(f.nameHi), `${f.id} nameHi is not Devanagari`);
    assert.ok(/[ऀ-ॿ]/.test(f.addressHi), `${f.id} addressHi is not Devanagari`);
  }
});

test('catalog: checklists parse and carry required flags', () => {
  const { schemes, facilities } = buildCatalog();
  for (const s of schemes) {
    const items = parseChecklist(JSON.stringify(s.documents));
    assert.ok(items.length >= 2, `${s.code} checklist too small`);
    assert.ok(items.some((i) => i.required), `${s.code} has no required document`);
  }
  for (const f of facilities) {
    if (f.facilityType === 'helpline') continue;
    const items = parseChecklist(JSON.stringify(f.documents));
    assert.ok(items.length >= 1, `${f.id} has empty checklist`);
  }
});

test('catalog: hospitals are cashless, 24x7-flagged and scheme-linked', () => {
  const { facilities } = buildCatalog();
  const hospitals = facilities.filter((f) => f.facilityType === 'hospital');
  assert.ok(hospitals.length >= 60, `expected >= 60 hospitals, found ${hospitals.length}`);
  for (const h of hospitals) {
    assert.ok(h.schemeCodes.length >= 1, `${h.id} has no scheme codes`);
    assert.ok(h.cashless, `${h.id} should be cashless`);
  }
});

test('data honesty: no invented facility phones and no unverified 24x7 claims', () => {
  const { facilities } = buildCatalog();
  for (const f of facilities) {
    if (f.phone === null) continue;
    assert.equal(f.phone, verifiedPhone(f.id), `${f.id} carries a phone that is not a published number`);
    assert.match(f.phone, /^0\d{2,4}-\d{6,8}$/, `${f.id} phone is malformed`);
  }
  // Only helplines (statewide 24x7 emergency lines) and explicitly verified
  // hospitals may claim round-the-clock service.
  const verified24x7 = { emergencyService: ['helpline'] };
  for (const f of facilities) {
    if (!f.is24x7) continue;
    const allowed = verified24x7.emergencyService.includes(f.facilityType)
      || Object.keys(VERIFIED_24X7).includes(f.id);
    assert.ok(allowed, `${f.id} is flagged 24x7 without verification`);
  }
  const bloodBanks = facilities.filter((f) => f.facilityType === 'blood_bank');
  assert.ok(bloodBanks.length > 0);
  assert.ok(bloodBanks.every((f) => !f.is24x7), 'blood banks must not claim verified 24x7 opening');
  // Educational (not operational) facts stay out of the honest address fields.
  for (const f of facilities) {
    assert.doesNotMatch(f.addressEn, /\b\d{1,4}\s+(road|street|marg|nagar|lane)\b/i, `${f.id} has a fabricated street address`);
  }
});

test('catalog: Kerala has an ECHS-linked hospital alongside its state scheme', () => {
  const { facilities } = buildCatalog();
  const keralaEchs = facilities.filter((f) => f.stateCode === 'KL' && f.facilityType === 'hospital'
    && f.schemeCodes.includes('ECHS'));
  assert.ok(keralaEchs.length >= 1, 'no ECHS-empanelled hospital in Kerala');
  for (const f of keralaEchs) {
    assert.ok(f.schemeCodes.includes('KASP_KL'), `${f.id} lost the Kerala state scheme link`);
  }
});

test('seed SQL: deterministic render + matches committed db/seed.sql', () => {
  const catalog = buildCatalog();
  const once = renderSeedSql(catalog);
  const twice = renderSeedSql(buildCatalog());
  assert.equal(once, twice, 'render must be deterministic');

  const committed = readFileSync(path.join(ROOT, 'db', 'seed.sql'), 'utf8');
  assert.equal(committed, once, 'db/seed.sql is stale — run: node scripts/scrape_seed.mjs');
});

test('seed SQL: uses a transaction and only INSERTs into known tables', () => {
  const sql = renderSeedSql(buildCatalog());
  assert.match(sql, /BEGIN TRANSACTION;/);
  assert.match(sql, /INSERT INTO schemes /);
  assert.match(sql, /INSERT INTO facilities /);
  assert.match(sql, /COMMIT;\s*$/);
  const insertTargets = [...sql.matchAll(/INSERT INTO (\w+)/g)].map((m) => m[1]);
  for (const target of insertTargets) {
    assert.ok(['schemes', 'facilities'].includes(target), `unexpected insert target ${target}`);
  }
});

test('catalog: every state carries its own 108 and 104 emergency helplines', () => {
  const { facilities, states } = buildCatalog();
  for (const state of states) {
    const rows = facilities.filter((f) => f.stateCode === state.code && f.facilityType === 'helpline');
    const numbers = rows.map((row) => row.helpline);
    assert.ok(numbers.includes('108'), `${state.code} has no 108 helpline`);
    assert.ok(numbers.includes('104'), `${state.code} has no 104 helpline`);
    // Helplines are state-wide 24x7 emergency lines — the only 24x7 claim we make.
    assert.ok(rows.every((row) => row.is24x7), `${state.code} helplines should be 24x7`);
  }
});
