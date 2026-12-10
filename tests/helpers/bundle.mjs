/** Bundles a TypeScript module from the repo with esbuild and returns its exports. */
import { buildSync } from 'esbuild';
import { createRequire } from 'node:module';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

export function loadTsModule(relativePath) {
  const dir = mkdtempSync(path.join(tmpdir(), 'medize-mod-'));
  const outfile = path.join(dir, 'module.cjs');
  buildSync({
    entryPoints: [path.join(ROOT, relativePath)],
    bundle: true, platform: 'node', format: 'cjs', outfile, logLevel: 'silent',
    jsx: 'automatic',
  });
  return createRequire(import.meta.url)(outfile);
}
