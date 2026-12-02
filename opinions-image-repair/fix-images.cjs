/** Restore the two existing Opinions article cover images without replacing the page. */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const root = process.cwd();
const pkg = __dirname;
const dryRun = process.argv.includes('--dry-run');
const pageRel = 'src/pages/articles/index.astro';
const pageFile = path.join(root, pageRel);
const covers = [
  { slug: 'who-stole-their-childhoods', file: 'children-of-maoists.webp' },
  { slug: 'whose-liberation-after-all', file: 'whose-liberation.webp' },
];
const fail = (msg) => { console.error('\nERROR: ' + msg + '\nNothing changed.'); process.exit(1); };

if (!fs.existsSync(path.join(root, 'package.json'))) fail('Run in D:\\PilotLWE, the folder containing package.json.');
if (!fs.existsSync(pageFile)) fail('Cannot find src/pages/articles/index.astro.');
const original = fs.readFileSync(pageFile, 'utf8');
if (!original.includes("getCollection('articles')") || !original.includes('na-library-grid')) {
  fail('This Opinions page differs from the compact redesign. Share its current code before changing it.');
}

const fnStart = original.indexOf('const imageFor = (item: Article) => {');
if (fnStart < 0) fail('Cannot locate imageFor() in the Opinions page.');
const fnEndMarker = '\n};';
const fnEndStart = original.indexOf(fnEndMarker, fnStart);
if (fnEndStart < 0) fail('Cannot safely locate the end of imageFor().');
const fnEnd = fnEndStart + fnEndMarker.length;
const oldFunction = original.slice(fnStart, fnEnd);
if (!oldFunction.includes('data(item)') || !oldFunction.includes('asset(')) {
  fail('imageFor() has been customized. No automatic edit will be attempted.');
}

const newFunction = `// Keep the original artwork visible even if article metadata omits a cover field.
// Other articles continue to use their existing cover/image/heroImage values.
const opinionsCoverImages: Record<string, string> = {
  'who-stole-their-childhoods': '/images/articles/children-of-maoists.webp',
  'whose-liberation-after-all': '/images/articles/whose-liberation.webp',
};
const imageFor = (item: Article) => {
  const image = opinionsCoverImages[item.id] || data(item).cover || data(item).image || data(item).heroImage || '';
  return typeof image === 'string' ? (image ? asset(image) : '') : image?.src || '';
};`;

let updatedPage = original;
if (!original.includes('const opinionsCoverImages: Record<string, string>')) {
  updatedPage = original.slice(0, fnStart) + newFunction + original.slice(fnEnd);
}
const edits = [];
if (updatedPage !== original) edits.push({rel: pageRel, bytes: Buffer.from(updatedPage), existed: true});

for (const cover of covers) {
  const rel = `src/content/articles/${cover.slug}.md`;
  const abs = path.join(root, rel);
  if (!fs.existsSync(abs)) {
    console.log('  NOTE: Article Markdown not found: ' + rel + '. Listing image will still work.');
    continue;
  }
  const originalMd = fs.readFileSync(abs, 'utf8');
  const fm = originalMd.match(/^(---\r?\n)([\s\S]*?)(\r?\n---)(?=\r?\n|$)/);
  if (!fm) fail('Invalid YAML frontmatter in ' + rel);
  // Do not overwrite custom cover/image values. Add image only when missing.
  if (!/^\s*(?:image|cover|heroImage)\s*:/m.test(fm[2])) {
    const replacement = fm[1] + fm[2] + `\nimage: "/images/articles/${cover.file}"` + fm[3];
    const updatedMd = replacement + originalMd.slice(fm[0].length);
    edits.push({rel, bytes: Buffer.from(updatedMd), existed: true});
  }
}

for (const cover of covers) {
  const rel = `public/images/articles/${cover.file}`;
  const target = path.join(root, rel);
  const source = path.join(pkg, 'assets', cover.file);
  if (!fs.existsSync(source)) fail('Fix package is missing asset: ' + cover.file);
  if (!fs.existsSync(target)) edits.push({rel, bytes: fs.readFileSync(source), existed: false});
}

console.log('\nTHE NAXAL ARCHIVE - RESTORE OPINIONS IMAGES');
console.log('Project: ' + root);
for (const edit of edits) console.log('  ' + (edit.existed ? 'UPDATE ' : 'ADD    ') + edit.rel);
if (dryRun) { console.log('\nDry run complete. No files changed.'); process.exit(0); }
if (!edits.length) { console.log('\nAlready fixed. No files changed.'); process.exit(0); }

const stamp = new Date().toISOString().replace(/[:.]/g, '-') + '-' + crypto.randomBytes(3).toString('hex');
const backupDir = path.join(path.dirname(root), path.basename(root) + '-opinions-image-backups', stamp);
const manifest = {root, created: new Date().toISOString(), files: edits.map(({rel, existed}) => ({rel, existed}))};
try {
  for (const edit of edits) {
    if (!edit.existed) continue;
    const backup = path.join(backupDir, 'original', edit.rel);
    fs.mkdirSync(path.dirname(backup), {recursive: true});
    fs.copyFileSync(path.join(root, edit.rel), backup);
  }
  fs.mkdirSync(backupDir, {recursive: true});
  fs.writeFileSync(path.join(backupDir, 'manifest.json'), JSON.stringify(manifest, null, 2));
  for (const edit of edits) {
    const target = path.join(root, edit.rel);
    fs.mkdirSync(path.dirname(target), {recursive: true});
    fs.writeFileSync(target, edit.bytes);
  }
  console.log('\nImages restored locally. Backup: ' + backupDir);
  console.log('Now run npm.cmd run dev, then npm.cmd run build. Nothing was pushed to GitHub.');
} catch (error) {
  for (const edit of edits) {
    const target = path.join(root, edit.rel);
    const backup = path.join(backupDir, 'original', edit.rel);
    try {
      if (edit.existed && fs.existsSync(backup)) fs.copyFileSync(backup, target);
      else if (!edit.existed && fs.existsSync(target)) fs.unlinkSync(target);
    } catch (_) {}
  }
  console.error('Install failed; previous files restored where possible: ' + error.message);
  process.exit(1);
}
