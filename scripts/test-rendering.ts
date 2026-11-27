import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import {
  ASSETS,
  CHAPTERS,
  CHARACTERS,
  COPY,
  GAMES,
  LINKS,
  SKILL_ROWS,
} from '../src/data/profile';

function assert(condition: unknown, message: string): void {
  if (!condition) {
    throw new Error(`Rendering verification failed: ${message}`);
  }
}

const root = process.cwd();

assert(COPY.slogan.zh === '探月下，尘世万象', 'Missing exact Chinese slogan');
assert(COPY.slogan.en === 'To Decipher the Sublunary Sphere', 'Missing exact English slogan');
assert(LINKS.github === 'https://github.com/STMfan', 'GitHub URL mismatch');
assert(LINKS.bilibili === 'https://space.bilibili.com/625979245', 'Bilibili URL mismatch');
assert(LINKS.email === 'stmfanofficial@gmail.com', 'Email mismatch');
assert(LINKS.qq === '3626599388', 'QQ mismatch');
assert(
  LINKS.playlist === 'https://space.bilibili.com/625979245/favlist?fid=4151524245',
  'Playlist URL mismatch',
);
assert(LINKS.maibotDocs === 'https://docs.mai-mai.org/', 'MaiBot docs URL mismatch');
assert(LINKS.synaxisBackend === 'https://github.com/STMfan/Synaxis-backend', 'Synaxis backend URL mismatch');
assert(LINKS.synaxisFrontend === 'https://github.com/STMfan/Synaxis-frontend', 'Synaxis frontend URL mismatch');

assert(GAMES.length === 5, `Expected 5 games, found ${GAMES.length}`);
assert(GAMES.some((g) => g.copyValue === '279459622'), 'Missing Genshin UID 279459622');
assert(GAMES.some((g) => g.copyValue === '14846660'), 'Missing ZZZ UID 14846660');
assert(GAMES.some((g) => g.copyValue === 'STM__fan'), 'Missing Minecraft ID STM__fan');

const expectedChars = ['Wriothesley', 'Varka', 'Von Lycaon', 'Vyron', 'Gizmo'];
for (const name of expectedChars) {
  assert(
    CHARACTERS.some((c) => c.enName === name),
    `Missing favorite character ${name}`,
  );
}

assert(SKILL_ROWS.length === 4, 'Expected 4 skill rows');
assert(CHAPTERS.length === 7, 'Expected 7 chapters');

const localImages = [
  ASSETS.heroHorizon,
  ASSETS.serverMonolith,
  ASSETS.astrolabeDark,
  ASSETS.astrolabeLight,
  ASSETS.syzygyFinale,
  ASSETS.synaxisAsk,
  ASSETS.synaxisDerivative,
  ...GAMES.map((g) => g.image),
  ...CHARACTERS.map((c) => c.image),
];

for (const rel of localImages) {
  const absPath = join(root, 'public', rel.replace(/^\//, ''));
  assert(existsSync(absPath), `Missing local visual asset: ${rel}`);
}

const html = readFileSync(join(root, 'index.html'), 'utf8');
assert(
  html.includes('<meta name="color-scheme" content="light dark"'),
  'Missing color-scheme meta tag in index.html',
);
assert(html.includes('localStorage.getItem("color-scheme")'), 'Missing FOUC-prevention inline script');

console.log(
  `test:rendering passed — verified ${CHAPTERS.length} chapters, ${SKILL_ROWS.length} skills, ${GAMES.length} games, ${CHARACTERS.length} characters, and ${localImages.length} bundled visual assets.`,
);
