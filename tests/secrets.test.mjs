import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** List all tracked + untracked (non-ignored) repo files. */
function repoFiles() {
  const out = execFileSync('git', ['ls-files', '-co', '--exclude-standard'], { cwd: ROOT, encoding: 'utf8' });
  return out.split('\n').filter(Boolean);
}

const SECRET_KEY_NAMES = ['GROQ_API_KEY', 'GEMINI_API_KEY', 'OPENROUTER_API_KEY'];
// A hardcoded assignment of a real-looking value, e.g. GROQ_API_KEY = "gsk_..."
const HARDCODED_ASSIGNMENT = new RegExp(
  `(${SECRET_KEY_NAMES.join('|')})\\s*["']?\\s*[:=]\\s*["'][^"'\\s]{6,}["']`,
);
// Raw provider key literals anywhere in the repo.
const KEY_LITERAL = /(gsk_[A-Za-z0-9]{10,}|sk-or-v1-[A-Za-z0-9]{10,}|AIza[0-9A-Za-z_-]{15,})/;

test('no API key is ever hardcoded in the repository', () => {
  const files = repoFiles();
  assert.ok(files.length > 0, 'expected repository files');

  const offenders = [];
  for (const file of files) {
    if (file === 'tests/secrets.test.mjs') continue; // this file contains the patterns
    if (file.startsWith('tests/secrets.test.mjs')) continue;
    const absolute = path.join(ROOT, file);
    let content;
    try {
      content = execFileSync('git', ['show', `:${file}`], { cwd: ROOT, encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });
    } catch {
      // untracked file — read from disk
      content = execFileSync('cat', [absolute], { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });
    }
    if (HARDCODED_ASSIGNMENT.test(content)) offenders.push(`${file}: hardcoded secret assignment`);
    if (KEY_LITERAL.test(content)) offenders.push(`${file}: provider API key literal`);
  }

  assert.deepEqual(offenders, [], `secret leak(s) detected:\n${offenders.join('\n')}`);
});

test('no .env / .dev.vars secrets are tracked by git', () => {
  const files = repoFiles();
  const trackedSecretFiles = files.filter((f) =>
    f !== '.env.example' && /(^|\/)(\.env(\..+)?|\.dev\.vars(\..+)?|.*\.pem|.*\.key)$/.test(f),
  );
  assert.deepEqual(trackedSecretFiles, [], `secret-looking files tracked: ${trackedSecretFiles.join(', ')}`);
});

test('wrangler.toml declares the D1 binding but no secret values', () => {
  const wrangler = readFileSync(path.join(ROOT, 'wrangler.toml'), 'utf8');
  assert.match(wrangler, /\[\[d1_databases\]\]/);
  assert.match(wrangler, /binding\s*=\s*"DB"/);
  for (const key of SECRET_KEY_NAMES) {
    const assignment = new RegExp(`${key}\\s*=\\s*["'][^"']+["']`);
    assert.ok(!assignment.test(wrangler), `${key} must not appear with a value in wrangler.toml`);
  }
});
