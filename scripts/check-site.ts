import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

function assert(condition: unknown, message: string): void {
  if (!condition) {
    throw new Error(`Site check failed: ${message}`);
  }
}

const distDir = join(process.cwd(), 'dist');
assert(existsSync(distDir), 'dist directory does not exist');

const indexPath = join(distDir, 'index.html');
assert(existsSync(indexPath), 'dist/index.html missing');

const html = readFileSync(indexPath, 'utf8');
assert(html.includes('STMfan'), 'dist/index.html missing STMfan title');
assert(html.includes('color-scheme'), 'dist/index.html missing color-scheme meta');

const requiredFiles = [
  '_headers',
  'favicon.svg',
  'THIRD-PARTY-LICENSES.txt',
  'art/sublunary-horizon.jpg',
  'art/server-monolith.jpg',
  'art/ludography-motif.jpg',
  'art/astrolabe-emblem.jpg',
  'art/astrolabe-parchment.jpg',
  'art/syzygy-finale.jpg',
];

for (const rel of requiredFiles) {
  const full = join(distDir, rel);
  assert(existsSync(full), `Missing built file: dist/${rel}`);
  assert(statSync(full).size > 0, `Empty built file: dist/${rel}`);
}

console.log(`check:site passed — verified dist/index.html and ${requiredFiles.length} Cloudflare Pages assets.`);
