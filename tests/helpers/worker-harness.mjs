/**
 * Test harness: bundles the real Worker (src/worker/index.ts) and runs it against
 * a real SQLite database through a D1-compatible adapter. Queries are executed by
 * SQLite itself, so SQL-level bugs are caught (unlike string-matching fakes).
 */
import { buildSync } from 'esbuild';
import { DatabaseSync } from 'node:sqlite';
import { createRequire } from 'node:module';
import { readFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

let cachedWorker = null;
/** Bundles src/worker/index.ts once per test process and returns its default export. */
export function loadWorker() {
  if (cachedWorker) return cachedWorker;
  const dir = mkdtempSync(path.join(tmpdir(), 'medize-worker-'));
  const outfile = path.join(dir, 'worker.cjs');
  buildSync({
    entryPoints: [path.join(ROOT, 'src/worker/index.ts')],
    bundle: true, platform: 'node', format: 'cjs', outfile, logLevel: 'silent',
  });
  cachedWorker = createRequire(import.meta.url)(outfile).default;
  return cachedWorker;
}

/** Wraps a node:sqlite database in the subset of the D1 Database API the Worker uses. */
export function d1(db) {
  class Statement {
    constructor(sql) { this.sql = sql; this.params = []; }
    bind(...params) { this.params = params; return this; }
    async first() { return db.prepare(this.sql).get(...this.params) ?? null; }
    async all() { return { results: db.prepare(this.sql).all(...this.params), success: true, meta: {} }; }
    async run() { const { changes } = db.prepare(this.sql).run(...this.params); return { success: true, meta: { changes } }; }
  }
  return { prepare: (sql) => new Statement(sql) };
}

/** Fresh in-memory database with db/schema.sql applied. */
export function openDatabase() {
  const db = new DatabaseSync(':memory:');
  db.exec(readFileSync(path.join(ROOT, 'db', 'schema.sql'), 'utf8'));
  return db;
}

/** Inserts one object as a row; keys are column names. */
export function insertRow(db, table, row) {
  const columns = Object.keys(row);
  db.prepare(`INSERT INTO ${table} (${columns.join(', ')}) VALUES (${columns.map(() => '?').join(', ')})`)
    .run(...columns.map((column) => row[column]));
}

/** Calls the Worker fetch handler with a same-origin request. */
export async function callWorker(env, path, { method = 'GET', body, headers = {} } = {}) {
  const worker = loadWorker();
  const init = { method, headers: { ...headers } };
  if (body !== undefined) {
    init.body = typeof body === 'string' || ArrayBuffer.isView(body) ? body : JSON.stringify(body);
    init.headers['content-type'] ??= 'application/json';
  }
  return worker.fetch(new Request(`https://medize.test${path}`, init), env);
}
