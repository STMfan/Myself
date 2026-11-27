import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import {
  ASSETS,
  ACTS,
  CHARACTERS,
  COMMISSION_TRACKS,
  GAMES,
  LINKS,
  PROFILE_COPY,
  SKILL_DOMAINS,
} from '../src/data/profile';

function assert(condition: unknown, message: string): void {
  if (!condition) {
    throw new Error(`Rendering verification failed: ${message}`);
  }
}

const root = process.cwd();

// 1. Verify required profile facts & slogan
assert(PROFILE_COPY.slogan.zh === '探月下，尘世万象', 'Missing exact Chinese slogan');
assert(
  PROFILE_COPY.slogan.en === 'To Decipher the Sublunary Sphere',
  'Missing exact English slogan',
);
assert(LINKS.github === 'https://github.com/STMfan', 'GitHub URL mismatch');
assert(LINKS.bilibili === 'https://space.bilibili.com/625979245', 'Bilibili URL mismatch');
assert(LINKS.email === 'stmfanofficial@gmail.com', 'Email mismatch');
assert(LINKS.qq === '3626599388', 'QQ mismatch');
assert(
  LINKS.playlist === 'https://space.bilibili.com/625979245/favlist?fid=4151524245',
  'Playlist URL mismatch',
);
assert(LINKS.maibotDocs === 'https://docs.mai-mai.org/', 'MaiBot docs URL mismatch');

// 2. Verify all 5 games and exact UIDs / Minecraft ID
assert(GAMES.length === 5, `Expected 5 games, found ${GAMES.length}`);
assert(GAMES.some((g) => g.accountValue === '279459622'), 'Missing Genshin UID 279459622');
assert(GAMES.some((g) => g.accountValue === '14846660'), 'Missing ZZZ UID 14846660');
assert(GAMES.some((g) => g.accountValue === 'STM__fan'), 'Missing Minecraft ID STM__fan');

// 3. Verify all 5 favorite characters
const expectedChars = ['Wriothesley', 'Varka', 'Von Lycaon', 'Vyron', 'Gizmo'];
for (const name of expectedChars) {
  assert(
    CHARACTERS.some((c) => c.enName === name),
    `Missing favorite character ${name}`,
  );
}

// 4. Verify skill domains, commissions, acts, and local generated artwork files
assert(SKILL_DOMAINS.length === 4, 'Expected 4 skill domains');
assert(COMMISSION_TRACKS.length === 3, 'Expected 3 commission tracks');
assert(ACTS.length === 7, 'Expected 7 single-take acts');

for (const art of [
  ASSETS.heroHorizon,
  ASSETS.serverMonolith,
  ASSETS.ludographyMotif,
  ASSETS.astrolabeDark,
  ASSETS.astrolabeLight,
  ASSETS.syzygyFinale,
]) {
  const absPath = join(root, 'public', art.replace(/^\//, ''));
  assert(existsSync(absPath), `Missing artwork asset: ${art}`);
}

// 5. Verify index.html has FOUC-free color-scheme meta & inline script
const html = readFileSync(join(root, 'index.html'), 'utf8');
assert(
  html.includes('<meta name="color-scheme" content="light dark"'),
  'Missing color-scheme meta tag in index.html',
);
assert(html.includes('localStorage.getItem("color-scheme")'), 'Missing FOUC-prevention inline script');

console.log(
  `test:rendering passed — verified ${ACTS.length} acts, ${SKILL_DOMAINS.length} skills, ${GAMES.length} games, ${CHARACTERS.length} characters, and all local & external references.`,
);
