#!/usr/bin/env node
/**
 * Installs History > Document Repository into an existing PilotLWE Astro site.
 * Run from the project root: node .\document-repository-five-downloads\install.cjs --dry-run
 * Then: node .\document-repository-five-downloads\install.cjs
 *
 * Non-destructive by default: existing destination files are not overwritten.
 * Only the History dropdown block in Header.astro is changed.
 */
'use strict';
const fs = require('node:fs');
const path = require('node:path');

const root = process.cwd();
const dryRun = process.argv.includes('--dry-run');
const force = process.argv.includes('--force');
const setup = __dirname;
const headerFile = path.join(root, 'src', 'components', 'Header.astro');
const paths = [
  'src/data/historyDocuments.ts',
  'src/components/DocumentRepository.astro',
  'src/pages/history/documents/index.astro',
  'public/docs/marxism-leninism-maoism-2004.pdf',
  'public/docs/party-programme-2004.pdf',
  'public/docs/political-resolution-2004.pdf',
  'public/docs/party-constitution.pdf',
  'public/docs/strategy-tactics-indian-revolution-2004.pdf',
];
const historyBlock = `      <!-- HISTORY DROPDOWN -->
      <div class="nav-dropdown">
        <a class="nav-dropdown-trigger" href={url('history/')}>History</a>
        <div class="dropdown-menu background-menu">
          <div class="dropdown-label">HISTORY</div>
          <a href={url('history/')}>
            <span>
              <strong>History of the Naxalite Movement</strong>
              <small>Evolution, key phases and political organisation</small>
            </span>
          </a>
          <a href={url('history/documents/')}>
            <span>
              <strong>Document Repository</strong>
              <small>Historical texts, official records and research</small>
            </span>
          </a>
        </div>
      </div>`;

function fail(message) {
  console.error(`ERROR: ${message}\nNothing changed.`);
  process.exit(1);
}
function read(file) { return fs.readFileSync(file, 'utf8'); }
function sameFile(a, b) { return fs.readFileSync(a).equals(fs.readFileSync(b)); }
function locateHistoryBlock(source) {
  const startMarker = source.indexOf('<!-- HISTORY DROPDOWN -->');
  const endMarker = source.indexOf('<!-- DATA & VISUALS DROPDOWN -->', startMarker + 1);
  if (startMarker >= 0 && endMarker > startMarker) {
    const start = source.lastIndexOf('\n', startMarker - 1) + 1;
    return { start, end: source.lastIndexOf('\n', endMarker - 1) + 1 };
  }

  // Fallback for versions without the section comments: find the nav-dropdown
  // that owns the History trigger, then balance its nested <div> elements.
  const historyTrigger = /<a\b[^>]*class=["'][^"']*nav-dropdown-trigger[^"']*["'][^>]*>\s*History\s*<\/a>/g;
  const matches = [...source.matchAll(historyTrigger)];
  if (matches.length !== 1) return null;
  const triggerIndex = matches[0].index;
  const preceding = source.slice(0, triggerIndex);
  const opens = [...preceding.matchAll(/<div\b[^>]*class=["'][^"']*\bnav-dropdown\b[^"']*["'][^>]*>/g)];
  if (!opens.length) return null;
  const start = opens[opens.length - 1].index;
  let depth = 0;
  const tags = /<\/?div\b[^>]*>/g;
  tags.lastIndex = start;
  for (const tag of source.matchAll(tags)) {
    if (tag.index < start) continue;
    depth += tag[0].startsWith('</') ? -1 : 1;
    if (depth === 0) return { start, end: tag.index + tag[0].length };
  }
  return null;
}
function patchHeader(source) {
  const block = locateHistoryBlock(source);
  if (!block) fail('Could not identify the History dropdown safely. Please share src/components/Header.astro.');
  return source.slice(0, block.start) + historyBlock + '\n\n' + source.slice(block.end).replace(/^\s*\n/, '');
}

if (!fs.existsSync(headerFile)) fail(`Header not found: ${headerFile}`);
for (const required of ['src/layouts/BaseLayout.astro', 'src/components/Footer.astro', 'src/pages/history']) {
  if (!fs.existsSync(path.join(root, required))) fail(`Expected Astro site structure missing: ${required}`);
}
for (const relative of paths) {
  if (!fs.existsSync(path.join(setup, relative))) fail(`Installation package incomplete: ${relative}`);
}
const oldHeader = read(headerFile);
const newHeader = patchHeader(oldHeader);
const actions = [];
if (oldHeader !== newHeader) actions.push({ type: 'update', relative: 'src/components/Header.astro', target: headerFile });
for (const relative of paths) {
  const target = path.join(root, relative);
  const src = path.join(setup, relative);
  if (!fs.existsSync(target)) {
    actions.push({ type: 'create', relative, target, src });
  } else if (!sameFile(target, src)) {
    if (!force) fail(`${relative} already exists with different content. Review it first or rerun with --force to back it up and replace it.`);
    actions.push({ type: 'replace', relative, target, src });
  }
}
console.log('Document Repository installer');
console.log(`Project: ${root}`);
console.log(`Mode: ${dryRun ? 'DRY RUN (no files changed)' : 'INSTALL'}`);
if (!actions.length) { console.log('Already installed. No changes needed.'); process.exit(0); }
for (const a of actions) console.log(`  ${a.type.toUpperCase().padEnd(7)} ${a.relative}`);
if (dryRun) { console.log('Dry run passed.'); process.exit(0); }

const backupRoot = path.join(root, '.document-repository-backups', new Date().toISOString().replace(/[:.]/g, '-'));
const backupTargets = actions.filter((a) => a.type !== 'create');
if (backupTargets.length) {
  for (const action of backupTargets) {
    const backupFile = path.join(backupRoot, action.relative);
    fs.mkdirSync(path.dirname(backupFile), { recursive: true });
    fs.copyFileSync(action.target, backupFile);
  }
  console.log(`Backups saved: ${backupRoot}`);
}
for (const action of actions) {
  fs.mkdirSync(path.dirname(action.target), { recursive: true });
  if (action.type === 'update') fs.writeFileSync(action.target, newHeader, 'utf8');
  else fs.copyFileSync(action.src, action.target);
}
console.log('Installation complete. Run: npm.cmd run build && npm.cmd run dev');
console.log('Then open: http://localhost:4321/PilotLWE/history/documents/');
