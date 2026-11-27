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
  'favicon.png',
  'THIRD-PARTY-LICENSES.txt',
  'art/sublunary-horizon.jpg',
  'art/server-monolith.jpg',
  'art/astrolabe-emblem.jpg',
  'art/astrolabe-silver.jpg',
  'art/syzygy-finale.jpg',
  'media/synaxis-ask.png',
  'media/synaxis-derivative.png',
  'media/char-wriothesley.webp',
  'media/char-varka.webp',
  'media/char-lycaon.webp',
  'media/char-vyron.jpg',
  'media/char-gizmo.jpg',
  'media/game-phigros.webp',
  'media/game-deltaforce.jpg',
  'media/game-genshin.webp',
  'media/game-zzz.webp',
  'media/game-minecraft.jpg',
];

for (const rel of requiredFiles) {
  const full = join(distDir, rel);
  assert(existsSync(full), `Missing built file: dist/${rel}`);
  assert(statSync(full).size > 0, `Empty built file: dist/${rel}`);
}

console.log(`check:site passed — verified dist/index.html and ${requiredFiles.length} Cloudflare Pages assets.`);
