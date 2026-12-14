#!/usr/bin/env node
/**
 * scripts/check_sql.mjs — validates db/schema.sql + db/seed.sql against a
 * real SQLite engine (node:sqlite, bundled with Node >= 22.5) so the gate can
 * prove the D1 schema and seed are executable and structurally sound.
 */

import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

let failures = 0;
function assert(condition, message) {
  if (condition) {
    console.log(`  ok: ${message}`);
  } else {
    failures += 1;
    console.error(`  FAIL: ${message}`);
  }
}

const schemaSql = readFileSync(path.join(ROOT, 'db', 'schema.sql'), 'utf8');
const seedSql = readFileSync(path.join(ROOT, 'db', 'seed.sql'), 'utf8');

const db = new DatabaseSync(':memory:');

console.log('==> executing db/schema.sql');
db.exec(schemaSql);

console.log('==> executing db/seed.sql');
db.exec(seedSql);

const migrations = path.join(ROOT, 'db', 'migrations');
for (const file of readdirSync(migrations).filter((name) => name.endsWith('.sql')).sort()) {
  console.log(`==> executing db/migrations/${file}`);
  db.exec(readFileSync(path.join(migrations, file), 'utf8'));
}

console.log('==> schema shape');
const tableNames = db
  .prepare(`SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name`)
  .all()
  .map((r) => r.name);
assert(tableNames.includes('schemes'), 'table `schemes` exists');
assert(tableNames.includes('facilities'), 'table `facilities` exists');
assert(tableNames.includes('workspace_entries'), 'private workspace entries table exists');
assert(tableNames.includes('workspace_reports'), 'private workspace reports table exists');

const facilityColumns = new Set(
  db.prepare('PRAGMA table_info(facilities)').all().map((r) => r.name),
);
for (const col of [
  'name_en', 'name_hi', 'facility_type', 'state_code', 'district',
  'scheme_codes_json', 'documents_json', 'helpline', 'is_24x7', 'cashless',
]) {
  assert(facilityColumns.has(col), `facilities.${col} column exists`);
}

const schemeColumns = new Set(
  db.prepare('PRAGMA table_info(schemes)').all().map((r) => r.name),
);
for (const col of ['code', 'name_en', 'name_hi', 'level', 'state_code', 'documents_json', 'helpline']) {
  assert(schemeColumns.has(col), `schemes.${col} column exists`);
}

const indexCount = db
  .prepare(`SELECT COUNT(*) AS n FROM sqlite_master WHERE type = 'index' AND name LIKE 'idx_%'`)
  .get().n;
assert(indexCount >= 5, `at least 5 named indexes exist (found ${indexCount})`);

console.log('==> D1 statement size');
// Cloudflare D1 rejects single SQL statements over ~100 KB (SQLITE_TOOBIG under
// `wrangler d1 execute --local`). Statements in the seed end at a `;` line break.
const longestStatement = Math.max(
  ...seedSql.split(';\n').map((stmt) => Buffer.byteLength(stmt, 'utf8')),
);
assert(longestStatement < 100_000, `every seed statement is < 100 KB for D1 (largest ${longestStatement} bytes)`);

console.log('==> row counts & coverage');
const schemeCount = db.prepare('SELECT COUNT(*) AS n FROM schemes').get().n;
const facilityCount = db.prepare('SELECT COUNT(*) AS n FROM facilities').get().n;
assert(schemeCount >= 20, `schemes >= 20 (found ${schemeCount})`);
assert(facilityCount >= 150, `facilities >= 150 (found ${facilityCount})`);

const stateCount = db
  .prepare(`SELECT COUNT(DISTINCT state_code) AS n FROM facilities WHERE state_code <> 'IN'`)
  .get().n;
assert(stateCount >= 15, `facilities span >= 15 states/UTs (found ${stateCount})`);

const centralCount = db.prepare(`SELECT COUNT(*) AS n FROM schemes WHERE level = 'central'`).get().n;
const stateSchemes = db.prepare(`SELECT COUNT(*) AS n FROM schemes WHERE level = 'state'`).get().n;
assert(centralCount >= 4, `>= 4 central schemes (found ${centralCount})`);
assert(stateSchemes >= 12, `>= 12 state schemes (found ${stateSchemes})`);

console.log('==> required programme codes');
for (const code of ['PMJAY', 'CGHS', 'ECHS', 'ESIC']) {
  assert(
    db.prepare('SELECT COUNT(*) AS n FROM schemes WHERE code = ?').get(code).n === 1,
    `scheme ${code} present`,
  );
}
for (const type of ['hospital', 'jan_aushadhi', 'blood_bank', 'helpline']) {
  assert(
    db.prepare('SELECT COUNT(*) AS n FROM facilities WHERE facility_type = ?').get(type).n > 0,
    `facility_type ${type} present`,
  );
}

console.log('==> emergency helplines');
for (const num of ['108', '102', '112', '14555', '104']) {
  assert(
    db.prepare(`SELECT COUNT(*) AS n FROM facilities WHERE helpline = ?`).get(num).n > 0,
    `helpline ${num} present`,
  );
}

console.log('==> bilingual & checklist integrity');
const nonBilingual = db
  .prepare(`SELECT COUNT(*) AS n FROM facilities WHERE trim(name_hi) = '' OR name_hi = name_en`)
  .get().n;
assert(nonBilingual === 0, 'every facility has a distinct Hindi name');

const badDocs = db
  .prepare(
    `SELECT COUNT(*) AS n FROM (
       SELECT id FROM schemes WHERE json_array_length(documents_json) = 0
       UNION ALL
       SELECT id FROM facilities WHERE facility_type IN ('hospital','jan_aushadhi','blood_bank')
         AND json_array_length(documents_json) = 0
     )`,
  )
  .get().n;
assert(badDocs === 0, 'schemes & non-helpline facilities carry a non-empty documents_json');

const hospitalWithoutSchemes = db
  .prepare(`SELECT COUNT(*) AS n FROM facilities WHERE facility_type = 'hospital' AND json_array_length(scheme_codes_json) = 0`)
  .get().n;
assert(hospitalWithoutSchemes === 0, 'every hospital lists at least one scheme code');

const badChecklist = db
  .prepare(
    `SELECT COUNT(*) AS n FROM schemes,
       json_each(schemes.documents_json) AS item
      WHERE json_type(item.value, '$.id') IS NOT 'text'
         OR json_type(item.value, '$.en') IS NOT 'text'
         OR json_type(item.value, '$.hi') IS NOT 'text'
         OR json_type(item.value, '$.required') NOT IN ('true', 'false')`,
  )
  .get().n;
assert(badChecklist === 0, 'every scheme checklist item has id/en/hi/required');

if (failures > 0) {
  console.error(`\nSQL CHECK FAILED: ${failures} assertion(s) failed.`);
  process.exit(1);
}
console.log('\nSQL CHECK PASSED: schema + seed execute cleanly on SQLite.');
