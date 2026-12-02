#!/usr/bin/env node
'use strict';
/**
 * Update an EXISTING Document Repository to enable all five PDF downloads.
 * Leaves Header.astro, pages and other site content untouched.
 * Usage: node .\document-repository-five-downloads\update-downloads.cjs --dry-run
 *        node .\document-repository-five-downloads\update-downloads.cjs
 */
const fs = require('node:fs');
const path = require('node:path');
const root = process.cwd();
const setup = __dirname;
const dryRun = process.argv.includes('--dry-run');
const force = process.argv.includes('--force');
const changes = [
  'src/data/historyDocuments.ts',
  'src/components/DocumentRepository.astro',
  'public/docs/marxism-leninism-maoism-2004.pdf',
  'public/docs/party-programme-2004.pdf',
  'public/docs/political-resolution-2004.pdf',
  'public/docs/party-constitution.pdf',
  'public/docs/strategy-tactics-indian-revolution-2004.pdf',
];
function fail(message) { console.error(`ERROR: ${message}\nNothing changed.`); process.exit(1); }
if (!fs.existsSync(path.join(root, 'src/components/DocumentRepository.astro')) ||
    !fs.existsSync(path.join(root, 'src/pages/history/documents/index.astro'))) {
  fail('Document Repository is not installed. Use install.cjs instead.');
}
const actions = [];
for (const relative of changes) {
  const source = path.join(setup, relative);
  const target = path.join(root, relative);
  if (!fs.existsSync(source)) fail(`Package incomplete: ${relative}`);
  if (!fs.existsSync(target)) actions.push({ kind: 'CREATE', relative, source, target });
  else if (!fs.readFileSync(source).equals(fs.readFileSync(target))) {
    actions.push({ kind: 'UPDATE', relative, source, target });
  }
}
console.log('Enable downloads for all five documents');
console.log(`Project: ${root}`);
console.log(`Mode: ${dryRun ? 'DRY RUN' : 'UPDATE'}`);
if (!actions.length) { console.log('Already up to date.'); process.exit(0); }
for (const a of actions) console.log(`  ${a.kind.padEnd(7)} ${a.relative}`);
if (dryRun) { console.log('Dry run passed. No files changed.'); process.exit(0); }
const backupRoot = path.join(root, '.document-repository-backups', new Date().toISOString().replace(/[:.]/g, '-'));
for (const a of actions.filter(x => x.kind === 'UPDATE')) {
  const backup = path.join(backupRoot, a.relative);
  fs.mkdirSync(path.dirname(backup), { recursive: true });
  fs.copyFileSync(a.target, backup);
}
for (const a of actions) {
  fs.mkdirSync(path.dirname(a.target), { recursive: true });
  fs.copyFileSync(a.source, a.target);
}
console.log('Updated. Existing files were backed up if changed.');
console.log('Run: npm.cmd run build && npm.cmd run dev');
