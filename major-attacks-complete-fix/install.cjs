#!/usr/bin/env node
'use strict';

/**
 * Installs the gallery and its already-corrected chronological layout.
 * Safe defaults: do not replace existing component, data or image assets.
 * Does not modify existing MajorIncidents charts or unrelated pages.
 */
const fs = require('fs');
const path = require('path');
const root = process.cwd();
const src = __dirname;
const dryRun = process.argv.includes('--dry-run');

function rel(file) { return path.relative(root, file).replace(/\\/g, '/'); }
function fail(message) { console.error('ERROR:', message, '\nNothing changed.'); process.exit(1); }
const pageCandidates = [
  'src/pages/data-visuals/major-incidents.astro',
  'src/pages/data-visuals/major-incidents/index.astro',
];
const pageRel = pageCandidates.find(p => fs.existsSync(path.join(root, p)));
if (!pageRel) fail('Major Incidents page was not found at src/pages/data-visuals/major-incidents.astro or major-incidents/index.astro.');
const page = path.join(root, pageRel);
const before = fs.readFileSync(page, 'utf8');
const frontmatter = before.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/);
const closingMains = [...before.matchAll(/<\/main\s*>/gi)];
if (!frontmatter || closingMains.length !== 1) fail('Unexpected Major Incidents page structure. Please share your src/pages/data-visuals/major-incidents.astro for an exact fix.');
const componentPath = path.join(root, 'src/components/MajorMaoistAttacks.astro');
const componentSource = path.join(src, 'src/components/MajorMaoistAttacks.astro');
const newComponent = fs.readFileSync(componentSource, 'utf8');
const currentComponent = fs.existsSync(componentPath) ? fs.readFileSync(componentPath, 'utf8') : null;
if (currentComponent !== null && currentComponent !== newComponent) {
  fail('An existing MajorMaoistAttacks.astro differs from this version. To protect your changes, this installer will not overwrite it. Please share that file for a targeted patch.');
}
const impRel = path.relative(path.dirname(page), componentPath).replace(/\\/g, '/');
const imp = `import MajorMaoistAttacks from '${impRel.startsWith('.') ? impRel : './' + impRel}';`;
let updated = before;
if (!/\bimport\s+MajorMaoistAttacks\s+from\s+['"][^'"]+['"]/.test(updated)) {
  const index = frontmatter[0].lastIndexOf('---');
  updated = updated.slice(0, index) + imp + '\n' + updated.slice(index);
}
if (!/<MajorMaoistAttacks\b/.test(updated)) {
  updated = updated.replace(/<\/main\s*>/i, '    <MajorMaoistAttacks />\n  </main>');
}
const assets = [
  'src/components/MajorMaoistAttacks.astro',
  'src/data/majorMaoistAttacks.ts',
  ...fs.readdirSync(path.join(src, 'public/images/maoist-attacks')).filter(x => x.endsWith('.svg')).map(x => 'public/images/maoist-attacks/' + x),
];
const toCreate = assets.filter(p => !fs.existsSync(path.join(root, p)));
console.log(dryRun ? 'DRY RUN: No files changed.' : 'Installing corrected Major Maoist Attacks gallery...');
console.log('Page:', pageRel);
console.log('Page integration needed:', updated !== before ? 'yes' : 'no');
console.log('New files:', toCreate.length, 'of', assets.length);
console.log('Chronological order: oldest to newest. Year-range badge, incident counter and date sort removed.');
if (dryRun) process.exit(0);
if (updated !== before) {
  const backup = page + '.before-major-attacks-complete-fix.bak';
  if (!fs.existsSync(backup)) fs.copyFileSync(page, backup);
  fs.writeFileSync(page, updated, 'utf8');
  console.log('Updated:', pageRel);
}
for (const p of toCreate) {
  const target = path.join(root, p);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(path.join(src, p), target);
}
console.log('Success. Existing charts, data and other pages were not changed.');
console.log('Next: npm.cmd run build and npm.cmd run dev.');
