import { readdirSync, readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const rootDir = process.cwd();
const pkg = JSON.parse(readFileSync(join(rootDir, 'package.json'), 'utf8'));
const deps = Object.keys(pkg.dependencies ?? {});
const lines: string[] = [
  'STMfan Personal Observatory v3 — Third-Party Licenses',
  '======================================================',
  '',
];

for (const dep of deps) {
  const depDir = join(rootDir, 'node_modules', dep);
  const depPkgPath = join(depDir, 'package.json');
  if (!existsSync(depPkgPath)) continue;

  const depPkg = JSON.parse(readFileSync(depPkgPath, 'utf8'));
  const licenseType = depPkg.license ?? 'Unknown';
  lines.push(`${dep}@${depPkg.version} — License: ${licenseType}`);

  const files = readdirSync(depDir);
  const licenseFile = files.find((f) => /^licen[sc]e/i.test(f));
  if (licenseFile) {
    const text = readFileSync(join(depDir, licenseFile), 'utf8').trim();
    lines.push(text.slice(0, 1400));
  }
  lines.push('', '------------------------------------------------------', '');
}

const outDir = join(rootDir, 'public');
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'THIRD-PARTY-LICENSES.txt'), lines.join('\n'), 'utf8');
console.log(`Generated public/THIRD-PARTY-LICENSES.txt for ${deps.length} runtime dependencies.`);
