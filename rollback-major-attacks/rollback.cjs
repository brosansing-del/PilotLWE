#!/usr/bin/env node
'use strict';

/**
 * Surgical rollback of the Major Maoist Attacks gallery packages.
 * Keeps existing Major Incidents statistics, other pages and unrelated edits.
 * Does not reset git or overwrite a modified user-authored file.
 */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = process.cwd();
const dryRun = process.argv.includes('--dry-run');
const known = require('./known-files.json');
const relPath = (p) => p.replace(/\\/g, '/');
const full = (p) => path.join(root, p);
const exists = (p) => fs.existsSync(full(p));
const read = (p) => fs.readFileSync(full(p), 'utf8');
const hash = (p) => crypto.createHash('sha256').update(fs.readFileSync(full(p))).digest('hex');
const fail = (msg) => { console.error('ERROR:', msg); console.error('No files were changed.'); process.exit(1); };

if (!exists('src/pages') || !exists('src/components') || !exists('src/layouts/BaseLayout.astro')) {
  fail('Run from your Astro project root, e.g. D:\\PilotLWE, not the extracted package folder.');
}
const page = [
  'src/pages/data-visuals/major-incidents.astro',
  'src/pages/data-visuals/major-incidents/index.astro',
].find(exists);
if (!page) fail('Cannot locate the original Major Incidents page. Nothing changed.');
const header = 'src/components/Header.astro';
if (!exists(header)) fail('Cannot locate src/components/Header.astro.');

const beforePage = read(page);
const beforeHeader = read(header);
let afterPage = beforePage
  .replace(/^[ \t]*import[ \t]+MajorMaoistAttacks[ \t]+from[ \t]+['"][^'"\r\n]+['"];?[ \t]*\r?\n/gm, '')
  .replace(/^[ \t]*<MajorMaoistAttacks\s*\/>[ \t]*\r?\n/gm, '');
if (/\bMajorMaoistAttacks\b/.test(afterPage)) {
  fail('Nonstandard gallery code remains in ' + page + '. Share this file for a safe exact edit.');
}

// Remove ONLY the dropdown entry inserted by our separate-page installer.
const menuLink = /^[ \t]*<a\s+href=\{url\(['"]data-visuals\/maoist-attacks\/['"]\)\}>[ \t]*\r?\n[ \t]*<span>[ \t]*\r?\n[ \t]*<strong>Major Maoist Attacks<\/strong>[ \t]*\r?\n[ \t]*<small>Chronological incident profiles with images<\/small>[ \t]*\r?\n[ \t]*<\/span>[ \t]*\r?\n[ \t]*<\/a>[ \t]*\r?\n?/gm;
let afterHeader = beforeHeader.replace(menuLink, '');

// Prefer exact pre-install snapshots when the only remaining difference is
// installer-created indentation/blank lines. Never discard unrelated edits.
const normaliseMainIndent = (s) => s.replace(/^[ \t]*<\/main>/gm, '</main>');
for (const backup of [page + '.before-maoist-gallery.bak', page + '.before-major-attacks-complete-fix.bak']) {
  if (!exists(backup)) continue;
  const original = read(backup);
  if (normaliseMainIndent(afterPage) === normaliseMainIndent(original)) {
    afterPage = original;
    break;
  }
}
const normaliseBlankLines = (s) => s.replace(/\r?\n[ \t]*\r?\n/g, '\n');
const headerBackup = header + '.before-separate-maoist-attacks.bak';
if (exists(headerBackup)) {
  const original = read(headerBackup);
  if (normaliseBlankLines(afterHeader) === normaliseBlankLines(original)) {
    afterHeader = original;
  }
}
if (/data-visuals\/maoist-attacks\//.test(afterHeader)) {
  fail('A customised Maoist Attacks menu link remains in Header.astro. Share it for a safe targeted removal.');
}

const standalone = 'src/pages/data-visuals/maoist-attacks.astro';
const component = 'src/components/MajorMaoistAttacks.astro';
const data = 'src/data/majorMaoistAttacks.ts';
const generatedAssets = Object.keys(known).filter((p) => p.startsWith('public/images/maoist-attacks/') && p.endsWith('.svg'));
const knownMatch = (p) => exists(p) && (known[p] || []).includes(hash(p));
if (exists(standalone) && !knownMatch(standalone)) {
  fail('The separate Maoist Attacks page has been edited since installation. Refusing to delete it.');
}

// Protect any gallery component used elsewhere in the site.
const externalRefs = [];
function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const e of fs.readdirSync(dir, {withFileTypes:true})) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(astro|tsx?|jsx?)$/.test(e.name)) {
      const rel = relPath(path.relative(root,p));
      if ([page, standalone, component].includes(rel)) continue;
      const txt = fs.readFileSync(p,'utf8');
      if (/\bMajorMaoistAttacks\b/.test(txt)) externalRefs.push(rel);
    }
  }
}
walk(full('src'));
const customComponent = exists(component) && !knownMatch(component);
const protectAssets = customComponent || externalRefs.length > 0;
const fileActions = [];
if (afterPage !== beforePage) fileActions.push({type:'edit',p:page,text:afterPage});
if (afterHeader !== beforeHeader) fileActions.push({type:'edit',p:header,text:afterHeader});
if (exists(standalone)) fileActions.push({type:'delete',p:standalone});
if (!protectAssets) {
  for (const p of [component,data,...generatedAssets]) {
    if (!exists(p)) continue;
    if (knownMatch(p)) {
      const backup = p + '.before-maoist-gallery.bak';
      if (exists(backup)) fileActions.push({type:'restore',p,backup});
      else fileActions.push({type:'delete',p});
    }
  }
}

console.log(dryRun ? 'DRY RUN — no changes made' : 'Rolling back Major Maoist Attacks additions');
if (!fileActions.length) console.log('No gallery changes found. The original pages are already restored.');
for (const a of fileActions) console.log(' - ' + a.type.toUpperCase() + ': ' + a.p);
if (protectAssets) {
  console.log(' - PRESERVED gallery assets: component is customised or referenced by other pages.');
  if (externalRefs.length) console.log(' - Other references:', externalRefs.join(', '));
}
const skipped = [component,data,...generatedAssets].filter((p) => exists(p) && !fileActions.some((a) => a.p === p));
if (skipped.length && !protectAssets) console.log(' - PRESERVED files that were modified or not created by the gallery:', skipped.join(', '));
if (dryRun || !fileActions.length) process.exit(0);

// Save every affected file first, so all changes are reversible.
const timestamp = new Date().toISOString().replace(/[:.]/g,'-');
const backupDir = path.join(__dirname, 'backups', timestamp);
for (const a of fileActions) {
  const target = path.join(backupDir, a.p);
  fs.mkdirSync(path.dirname(target),{recursive:true});
  fs.copyFileSync(full(a.p), target);
}
for (const a of fileActions) {
  if (a.type === 'edit') fs.writeFileSync(full(a.p),a.text,'utf8');
  else if (a.type === 'delete') fs.unlinkSync(full(a.p));
  else if (a.type === 'restore') fs.copyFileSync(full(a.backup),full(a.p));
}
console.log('\nRollback complete. Backups:', relPath(path.relative(root, backupDir)));
console.log('Your Major Incidents statistics page and other site sections were preserved.');
console.log('Next: npm.cmd run build && npm.cmd run dev');
