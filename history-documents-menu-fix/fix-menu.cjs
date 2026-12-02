#!/usr/bin/env node
/**
 * The Naxal Archive: repair History > Document Repository navigation.
 * This patch preserves all existing History links and does not overwrite
 * existing repository pages, document records, or PDF files.
 *
 * Usage from the Astro project root:
 *   node .\history-documents-menu-fix\fix-menu.cjs --dry-run
 *   node .\history-documents-menu-fix\fix-menu.cjs
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const project = process.cwd();
const bundle = __dirname;
const dryRun = process.argv.includes('--dry-run');
const headerPath = path.join(project, 'src', 'components', 'Header.astro');
const manifest = [
  'src/components/DocumentRepository.astro',
  'src/data/historyDocuments.ts',
  'public/docs/marxism-leninism-maoism-2004.pdf',
  'public/docs/party-programme-2004.pdf',
  'public/docs/political-resolution-2004.pdf',
  'public/docs/party-constitution.pdf',
  'public/docs/strategy-tactics-indian-revolution-2004.pdf',
];
const pageRelative = 'src/pages/history/documents/index.astro';

function stop(message) {
  console.error(`ERROR: ${message}\nNo files changed.`);
  process.exit(1);
}
function read(file) { return fs.readFileSync(file, 'utf8'); }
function divClose(source, openingIndex) {
  const re = /<div\b[^>]*>|<\/div\s*>/gi;
  re.lastIndex = openingIndex;
  let depth = 0;
  let token;
  while ((token = re.exec(source))) {
    depth += /^<\/div/i.test(token[0]) ? -1 : 1;
    if (depth === 0) {
      return { closeStart: token.index, end: re.lastIndex };
    }
    if (depth < 0) return null;
  }
  return null;
}
function findHistoryMenu(source) {
  const triggers = [...source.matchAll(/<a\b[^>]*class\s*=\s*["'][^"']*\bnav-dropdown-trigger\b[^"']*["'][^>]*>\s*History\s*<\/a>/gi)];
  if (triggers.length !== 1) stop('Expected one History dropdown trigger in src/components/Header.astro. Please share the History navigation code.');
  const triggerAt = triggers[0].index;
  const divs = [...source.slice(0, triggerAt).matchAll(/<div\b[^>]*>/gi)];
  const outer = divs.filter((m) => /class\s*=\s*["'][^"']*\bnav-dropdown\b[^"']*["']/i.test(m[0])).at(-1);
  if (!outer) stop('Could not identify the existing History dropdown container.');
  const outerEnd = divClose(source, outer.index);
  if (!outerEnd || triggerAt >= outerEnd.end) stop('History dropdown markup could not be parsed safely.');
  const within = source.slice(outer.index, outerEnd.end);
  const menu = [...within.matchAll(/<div\b[^>]*class\s*=\s*["'][^"']*\bdropdown-menu\b[^"']*["'][^>]*>/gi)].at(0);
  if (!menu) stop('History dropdown has no dropdown-menu element.');
  const menuStart = outer.index + menu.index;
  const menuEnd = divClose(source, menuStart);
  if (!menuEnd || menuEnd.end > outerEnd.end) stop('History dropdown menu structure is unexpected.');
  return { menuStart, menuEnd };
}

if (!fs.existsSync(path.join(project, 'package.json'))) stop('Run this script from the Astro project root (D:\\PilotLWE), where package.json exists.');
if (!fs.existsSync(headerPath)) stop('Missing src/components/Header.astro.');
const header = read(headerPath);
const { menuStart, menuEnd } = findHistoryMenu(header);
const menuContent = header.slice(menuStart, menuEnd.end);
let updatedHeader = header;
if (!/history\/documents\//.test(menuContent)) {
  if (/Document Repository/i.test(menuContent)) stop('A Document Repository item already exists but has an unexpected URL. Please share your Header.astro so it can be corrected without duplication.');
  const lineStart = header.lastIndexOf('\n', menuEnd.closeStart - 1) + 1;
  const newLink = [
    '          <a href={url(\'history/documents/\')}>',
    '            <span>',
    '              <strong>Document Repository</strong>',
    '              <small>Historical documents and research publications</small>',
    '            </span>',
    '          </a>',
    '',
  ].join('\n');
  updatedHeader = header.slice(0, lineStart) + newLink + header.slice(lineStart);
}

const create = [];
const hasPage = fs.existsSync(path.join(project, pageRelative)) ||
  fs.existsSync(path.join(project, 'src/pages/history/documents.astro'));
if (!hasPage) create.push(pageRelative);
for (const relative of manifest) {
  if (!fs.existsSync(path.join(project, relative))) create.push(relative);
}
for (const relative of create) {
  if (!fs.existsSync(path.join(bundle, relative))) stop(`Patch package is incomplete: ${relative}`);
}

console.log('History > Document Repository menu repair');
console.log(`Project: ${project}`);
console.log(`Mode: ${dryRun ? 'DRY RUN' : 'APPLY'}`);
console.log(updatedHeader === header ? '  Header: link already exists' : '  Header: add Document Repository to existing History dropdown');
console.log(hasPage ? '  Page: existing route preserved' : '  Page: create /history/documents/ route');
for (const relative of create) console.log(`  CREATE ${relative}`);
if (updatedHeader === header && !create.length) {
  console.log('Already complete; no changes necessary.');
  process.exit(0);
}
if (dryRun) {
  console.log('Dry run passed. No files changed.');
  process.exit(0);
}

if (updatedHeader !== header) {
  const backup = path.join(project, '.history-documents-menu-backups', `Header-${new Date().toISOString().replace(/[:.]/g, '-')}.astro`);
  fs.mkdirSync(path.dirname(backup), { recursive: true });
  fs.copyFileSync(headerPath, backup);
  fs.writeFileSync(headerPath, updatedHeader, 'utf8');
  console.log(`Header backup: ${backup}`);
}
for (const relative of create) {
  const dest = path.join(project, relative);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(path.join(bundle, relative), dest, fs.constants.COPYFILE_EXCL);
}
console.log('Repair complete. Run npm.cmd run build, then npm.cmd run dev.');
console.log('Open http://localhost:4321/PilotLWE/history/documents/');
