#!/usr/bin/env node
'use strict';

// Surgical, idempotent patch: changes only the MajorMaoistAttacks component.
// Leaves the incident data, images, other components, and page routes untouched.
const fs = require('fs');
const path = require('path');
const root = process.cwd();
const target = path.join(root, 'src', 'components', 'MajorMaoistAttacks.astro');
const dryRun = process.argv.includes('--dry-run');

if (!fs.existsSync(target)) {
  console.error('ERROR: src/components/MajorMaoistAttacks.astro was not found.');
  console.error('Install the original Major Maoist Attacks gallery first. Nothing changed.');
  process.exit(1);
}

const original = fs.readFileSync(target, 'utf8');
const oldSort = 'const incidents = [...majorMaoistAttacks].sort((a, b) => b.date.localeCompare(a.date));';
const newSort = 'const incidents = [...majorMaoistAttacks].sort((a, b) => a.date.localeCompare(b.date));';
const alreadyFixed = original.includes(newSort) &&
  !original.includes('class="mma-period"') &&
  !original.includes('data-mma-count') &&
  !original.includes('data-mma-sort');
if (alreadyFixed) {
  console.log('Already updated: incident cards are in ascending chronological order; extra blocks are absent.');
  process.exit(0);
}
if (!original.includes(oldSort) || !original.includes('class="mma-period"') ||
    !original.includes('data-mma-count') || !original.includes('data-mma-sort')) {
  console.error('ERROR: The component differs from the original gallery structure. Nothing changed.');
  console.error('Please share src/components/MajorMaoistAttacks.astro for a targeted fix.');
  process.exit(1);
}

let updated = original;
function removeOne(label, pattern) {
  const matches = [...updated.matchAll(new RegExp(pattern.source, pattern.flags.includes('g') ? pattern.flags : pattern.flags + 'g'))];
  if (matches.length !== 1) throw new Error(`Expected one ${label}; found ${matches.length}.`);
  updated = updated.replace(pattern, '');
}
function replaceOne(label, from, to) {
  if (updated.split(from).length !== 2) throw new Error(`Expected one ${label}.`);
  updated = updated.replace(from, to);
}
try {
  replaceOne('reverse chronological sort', oldSort, newSort);
  removeOne('year-range block', /^[ \t]*<div class="mma-period" aria-label="Chronology period">[^\r\n]*<\/div>\r?\n/m);
  removeOne('date-sort dropdown', /^[ \t]*<label>\r?\n[ \t]*<span class="mma-sr-only">Sort by date<\/span>[\s\S]*?<\/label>\r?\n/m);
  removeOne('incident count', /^[ \t]*<span class="mma-results" data-mma-count aria-live="polite">[^\r\n]*<\/span>\r?\n/m);
  removeOne('sort selector in script', /^[ \t]*const sort = root\.querySelector\('\[data-mma-sort\]'\);\r?\n/m);
  removeOne('grid selector in script', /^[ \t]*const grid = root\.querySelector\('\[data-mma-grid\]'\);\r?\n/m);
  removeOne('count selector in script', /^[ \t]*const count = root\.querySelector\('\[data-mma-count\]'\);\r?\n/m);
  removeOne('oldest-first toggle', /^[ \t]*const oldest = sort\.value === 'oldest';\r?\n/m);
  removeOne('client-side sorting', /^[ \t]*cards\.sort\(\(a, b\) => oldest \?[^\r\n]*\);\r?\n/m);
  removeOne('unnecessary card movement', /^[ \t]*grid\.appendChild\(card\);\r?\n/m);
  removeOne('count update', /^[ \t]*count\.textContent = [^\r\n]*;\r?\n/m);
  removeOne('sort change handler', /^[ \t]*sort\.addEventListener\('change', update\);\r?\n/m);
  for (const [label, pattern] of [
    ['period container style', /^\.mma-period \{[^\r\n]*\}\r?\n/m],
    ['period number style', /^\.mma-period strong \{[^\r\n]*\}\r?\n/m],
    ['period label style', /^\.mma-period span \{[^\r\n]*\}\r?\n/m],
    ['counter style', /^\.mma-results \{[^\r\n]*\}\r?\n/m],
  ]) removeOne(label, pattern);
  replaceOne('mobile period style', ' .mma-period { display:none; }', '');
  replaceOne('mobile counter style', ' .mma-results { margin-left:1px; }', '');
  replaceOne('mobile filter width', '.mma-filter-set { width:100%; display:grid; grid-template-columns:1fr 1fr; }', '.mma-filter-set { width:100%; display:grid; grid-template-columns:1fr; }');
  if (updated.includes('mma-period') || updated.includes('mma-results') || updated.includes('data-mma-sort') || updated.includes('data-mma-count')) {
    throw new Error('Unexpected leftover chronology badge, sort or count markup.');
  }
} catch (error) {
  console.error('ERROR:', error.message, 'Nothing changed.');
  process.exit(1);
}

if (dryRun) {
  console.log('DRY RUN: Ready to remove the year-range block, counter and sort dropdown.');
  console.log('Cards will appear oldest to newest; search and category filtering remain.');
  console.log('Only src/components/MajorMaoistAttacks.astro will be modified.');
  process.exit(0);
}
const backup = target + '.before-chronology-fix.bak';
if (!fs.existsSync(backup)) fs.copyFileSync(target, backup);
fs.writeFileSync(target, updated, 'utf8');
console.log('Updated src/components/MajorMaoistAttacks.astro');
console.log('Backup:', path.relative(root, backup));
console.log('Open /PilotLWE/data-visuals/major-incidents/ after npm.cmd run dev.');
