/**
 * The Naxal Archive: restore the interview section to the compact Opinions page.
 * Additive-only change: imports and mounts the existing ArchiveVideoCollection.
 * Never replaces article listing, data, images, quotes, or interview video files.
 * No network requests, Git commands, or external dependencies.
 */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const root = process.cwd();
const dryRun = process.argv.includes('--dry-run');
const pageRel = 'src/pages/articles/index.astro';
const componentRel = 'src/components/ArchiveVideoCollection.astro';
const dataRel = 'src/data/archiveVideos.ts';
const pagePath = path.join(root, pageRel);
const componentPath = path.join(root, componentRel);
const dataPath = path.join(root, dataRel);
const fail = (message) => {
  console.error('\nERROR: ' + message + '\nNo files changed.');
  process.exit(1);
};

if (!fs.existsSync(path.join(root, 'package.json'))) fail('Run this from your Astro project folder (D:\\PilotLWE).');
if (!fs.existsSync(pagePath)) fail('Missing ' + pageRel);
if (!fs.existsSync(componentPath)) fail('Missing ' + componentRel + '. Do not replace your interview data. Please share the missing file.');
if (!fs.existsSync(dataPath)) fail('Missing ' + dataRel + '. Please share this file so existing interviews can be restored without losing URLs.');

const original = fs.readFileSync(pagePath, 'utf8');
const component = fs.readFileSync(componentPath, 'utf8');
const videoData = fs.readFileSync(dataPath, 'utf8');
if (!original.startsWith('---') || !original.includes('getCollection(\'articles\')')) {
  fail('Unexpected Opinions page structure. Share src/pages/articles/index.astro so I can make a safe targeted fix.');
}
if (!component.includes('interviews') || !component.includes('archiveVideos')) {
  fail('Your ArchiveVideoCollection.astro does not appear to support interview mode. No automatic edits applied.');
}
if (!videoData.includes('archiveVideos')) fail('Your video data file differs from the expected catalogue. No automatic edits applied.');

const frontmatterEnd = original.indexOf('\n---', 3);
if (frontmatterEnd < 0) fail('Could not identify the Astro frontmatter closing marker.');
let updated = original;
const importLine = "import ArchiveVideoCollection from '../../components/ArchiveVideoCollection.astro';";
const hasImport = /import\s+ArchiveVideoCollection\s+from\s+['"]\.\.\/\.\.\/components\/ArchiveVideoCollection\.astro['"]/.test(updated);
const hasRender = /<ArchiveVideoCollection\b[^>]*\bmode\s*=\s*['"]interviews['"][^>]*\/?\s*>/.test(updated);

if (!hasImport) {
  // Insert in Astro frontmatter, before the first getCollection import.
  const target = "import { getCollection } from 'astro:content';";
  if (updated.includes(target)) {
    updated = updated.replace(target, importLine + '\n' + target);
  } else {
    const close = updated.indexOf('\n---', 3);
    updated = updated.slice(0, close) + '\n' + importLine + updated.slice(close);
  }
}
if (!hasRender) {
  const mainEndings = [...updated.matchAll(/^\s*<\/main>\s*$/gm)];
  if (mainEndings.length !== 1) fail('Expected one </main> closing tag. No automatic edits applied.');
  if (/\bid\s*=\s*['"]interviews['"]/.test(updated)) fail('An interviews section already exists but is not mounted using ArchiveVideoCollection. Please share the page.');
  const closing = mainEndings[0];
  updated = updated.slice(0, closing.index) + '    <ArchiveVideoCollection mode="interviews" />\n' + updated.slice(closing.index);
}

// The heading change is limited to the interview branch of the component.
const componentUpdated = component.includes('Conversations after surrender.')
  ? component.replaceAll('Conversations after surrender.', 'Voices from Inside the Movement.')
  : component;
const changes = [];
if (updated !== original) changes.push({rel: pageRel, text: updated});
if (componentUpdated !== component) changes.push({rel: componentRel, text: componentUpdated});

console.log('\nTHE NAXAL ARCHIVE - RESTORE OPINIONS INTERVIEWS');
console.log('Project: ' + root);
console.log('Interview entries available in the existing catalogue: ' + (videoData.match(/kind:\s*['"]interview['"]/g) || []).length);
console.log('Existing interview component: ' + componentRel);
console.log('Images, quotations, articles and video URLs are NOT modified.');
if (!changes.length) console.log('Interview section is already connected. No changes required.');
for (const change of changes) console.log('  UPDATE ' + change.rel);
if (dryRun) { console.log('\nDry run complete. Nothing changed.'); process.exit(0); }
if (!changes.length) { console.log('\nAlready up to date.'); process.exit(0); }

const stamp = new Date().toISOString().replace(/[:.]/g, '-') + '-' + crypto.randomBytes(3).toString('hex');
const backupRoot = path.join(path.dirname(root), path.basename(root) + '-interviews-restore-backups', stamp);
const backedUp = [];
try {
  for (const change of changes) {
    const source = path.join(root, change.rel);
    const backup = path.join(backupRoot, change.rel);
    fs.mkdirSync(path.dirname(backup), {recursive: true});
    fs.copyFileSync(source, backup);
    backedUp.push(change.rel);
  }
  fs.writeFileSync(path.join(backupRoot, 'manifest.json'), JSON.stringify({project: root, files: backedUp, created: new Date().toISOString()}, null, 2));
  for (const change of changes) fs.writeFileSync(path.join(root, change.rel), change.text, 'utf8');
  console.log('\nInterviews restored on the Opinions page.');
  console.log('Backup: ' + backupRoot);
  console.log('Preview: npm.cmd run dev, then open /PilotLWE/articles/#interviews');
  console.log('Nothing was pushed to GitHub.');
} catch (error) {
  for (const rel of backedUp) {
    const backup = path.join(backupRoot, rel);
    if (fs.existsSync(backup)) fs.copyFileSync(backup, path.join(root, rel));
  }
  console.error('Repair failed; backups were restored: ' + error.message);
  process.exit(1);
}
