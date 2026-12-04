/**
 * Removes ONLY the introductory Major Incidents hero from the current project's
 * MajorIncidents.astro file. Refuses ambiguous removals; backs up the file.
 * Run from the Astro project root: node remove-major-incidents-banner.cjs
 */
const fs = require('node:fs');
const path = require('node:path');
const file = path.resolve(process.cwd(), 'src/components/MajorIncidents.astro');
if (!fs.existsSync(file)) {
  console.error('Cannot find src/components/MajorIncidents.astro. Run this script in your PilotLWE project root.');
  process.exit(1);
}
const src = fs.readFileSync(file, 'utf8');
const phrase = /Beyond\s+(?:<[^>]+>\s*)*the\s+(?:<[^>]+>\s*)*numbers/i;
const hit = phrase.exec(src);
if (!hit) {
  console.error('Could not locate the "Beyond the numbers" banner. No files were changed.');
  console.error('Please share src/components/MajorIncidents.astro for a precise update.');
  process.exit(1);
}
// Scan normal HTML/Astro container tags, keeping ancestors active at the match.
// Also recognizes heroes composed with nested divs.
const token = /<\s*(\/?)\s*(section|div|header|article|aside|main|nav)\b([^>]*?)>/gi;
const opened = [];
const ancestors = [];
let m;
while ((m = token.exec(src)) && m.index < hit.index) {
  const tag = m[2].toLowerCase();
  if (m[1]) {
    const index = opened.map(x => x.tag).lastIndexOf(tag);
    if (index >= 0) opened.splice(index);
  } else if (!/\/\s*>$/.test(m[0])) {
    opened.push({tag, start:m.index, openEnd:token.lastIndex, attrs:m[3]});
  }
}
ancestors.push(...opened);
const likely = ancestors.filter(x => x.tag !== 'main' && x.tag !== 'nav' && /\b(hero|banner|masthead|intro)\b/i.test(x.attrs));
const section = [...ancestors].reverse().find(x => x.tag === 'section');
const chosen = likely.length ? likely[0] : section;
if (!chosen) {
  console.error('Unable to safely identify the banner container. No files changed.');
  process.exit(1);
}
// Find the matching close tag using balanced tags of the chosen type.
const sameType = new RegExp('<\\s*(\\/?)\\s*' + chosen.tag + '\\b[^>]*>', 'gi');
sameType.lastIndex = chosen.openEnd;
let depth = 1, end = -1;
while ((m = sameType.exec(src))) {
  if (m[1]) depth--; else if (!/\/\s*>$/.test(m[0])) depth++;
  if (depth === 0) {end = sameType.lastIndex;break;}
}
if (end < 0 || end - chosen.start > 70000 || end <= hit.index) {
  console.error('Ambiguous banner HTML; refusing to change any files.');
  process.exit(1);
}
const fragment = src.slice(chosen.start, end);
if (!/Major\s*(?:<[^>]+>\s*)*incidents/i.test(fragment) || !phrase.test(fragment)) {
  console.error('Selected container is not the expected hero. No files changed.');
  process.exit(1);
}
const before = src.slice(0,chosen.start), after = src.slice(end);
const result = (before + after).replace(/\n{4,}/g,'\n\n\n');
if (result.includes(fragment) || result.length >= src.length) throw new Error('No removal detected.');
const backup = file + '.before-banner-removal.bak';
fs.writeFileSync(backup,src,'utf8');
fs.writeFileSync(file,result,'utf8');
console.log('Removed introductory Major Incidents hero ('+ (end-chosen.start)+' characters).');
console.log('Updated:',file);
console.log('Backup:',backup);
console.log('Please run npm.cmd run dev and verify the incident controls below the hero.');
