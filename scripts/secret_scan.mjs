#!/usr/bin/env node
/**
 * scripts/secret_scan.mjs — fails if any AI provider secret is hardcoded.
 *
 * Scans every tracked + untracked (non-ignored) repository file for:
 *   1. assignments of GROQ_API_KEY / GEMINI_API_KEY / OPENROUTER_API_KEY to a
 *      string literal (in code, config, toml, json, sql, …),
 *   2. raw provider API key literals (gsk_…, sk-or-v1-…, AIza…),
 *   3. secret-looking files (.env, .dev.vars, private keys) tracked by git.
 *
 * Legitimate usage is via environment/Worker secrets: `env.GROQ_API_KEY`,
 * `process.env.GROQ_API_KEY`, `wrangler secret put GROQ_API_KEY` — none of
 * which match the patterns above.
 *
 * Exit code 0 = clean, 1 = leak detected.
 */

import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const KEY_NAMES = ['GROQ_API_KEY', 'GEMINI_API_KEY', 'OPENROUTER_API_KEY'];
const HARDCODED_ASSIGNMENT = new RegExp(
  `(${KEY_NAMES.join('|')})\\s*["']?\\s*[:=]\\s*["'][^"'\\s]{6,}["']`,
);
const KEY_LITERAL = /(gsk_[A-Za-z0-9]{10,}|sk-or-v1-[A-Za-z0-9]{10,}|AIza[0-9A-Za-z_-]{15,})/;
const SECRET_FILE = /(^|\/)(\.env(\..+)?|\.dev\.vars(\..+)?|id_rsa|.+\.pem)$/;

// Files that intentionally contain the detection patterns themselves.
const PATTERN_CARRIERS = new Set(['scripts/secret_scan.mjs', 'tests/secrets.test.mjs']);

function git(...args) {
  return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
}

const files = git('ls-files', '-co', '--exclude-standard')
  .split('\n')
  .filter(Boolean)
  .filter((f) => !PATTERN_CARRIERS.has(f));

const offenders = [];

for (const file of files) {
  if (SECRET_FILE.test(file)) {
    offenders.push(`${file}: secret-looking file is tracked/visible in the repo`);
    continue;
  }
  let content;
  try {
    content = git('show', `:${file}`);
  } catch {
    content = readFileSync(path.join(ROOT, file), 'utf8');
  }

  const lines = content.split('\n');
  lines.forEach((line, i) => {
    if (HARDCODED_ASSIGNMENT.test(line)) {
      offenders.push(`${file}:${i + 1}: hardcoded secret assignment — ${line.trim().slice(0, 120)}`);
    }
    if (KEY_LITERAL.test(line)) {
      offenders.push(`${file}:${i + 1}: provider API key literal — ${line.trim().slice(0, 120)}`);
    }
  });
}

if (offenders.length > 0) {
  console.error('SECRET SCAN FAILED:');
  for (const o of offenders) console.error(`  - ${o}`);
  process.exit(1);
}

console.log(`SECRET SCAN PASSED: ${files.length} files checked, ${KEY_NAMES.join(', ')} never hardcoded.`);
