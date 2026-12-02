/** Local-only, narrowly scoped Opinions page redesign. No network or Git operations. */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = process.cwd();
const pkg = __dirname;
const dryRun = process.argv.includes('--dry-run');
const fail = (message) => { console.error('\nERROR: ' + message + '\nNo files changed.'); process.exit(1); };
const pageRel = 'src/pages/articles/index.astro';
const pagePath = path.join(root, pageRel);
const templatePath = path.join(pkg, pageRel);
if (!fs.existsSync(path.join(root,'package.json'))) fail('Open VS Code in the Astro project root (D:\\PilotLWE). package.json is missing.');
if (!fs.existsSync(pagePath)) fail('Could not find src/pages/articles/index.astro. Please share that file before applying the redesign.');
if (!fs.existsSync(templatePath)) fail('Package is incomplete: replacement Opinions page is missing.');
const existing = fs.readFileSync(pagePath,'utf8');
if (!existing.includes("getCollection('articles')") || !existing.includes('na-library')) {
  fail('Your Opinions page has a different structure. Please share src/pages/articles/index.astro to avoid overwriting custom content.');
}
const replacement = fs.readFileSync(templatePath,'utf8');
const edits = [{rel:pageRel, next:replacement}];
const componentRoot = path.join(root,'src','components');
const candidatePaths = [];
if (fs.existsSync(componentRoot)) {
  for (const name of fs.readdirSync(componentRoot)) {
    if (!name.endsWith('.astro')) continue;
    const rel = `src/components/${name}`;
    const text = fs.readFileSync(path.join(root,rel),'utf8');
    if (text.includes('Conversations after surrender.')) candidatePaths.push({rel,text});
  }
}
for (const candidate of candidatePaths) {
  edits.push({rel:candidate.rel,next:candidate.text.replaceAll('Conversations after surrender.','Voices from Inside the Movement.')});
}
const changes = edits.filter(edit => fs.readFileSync(path.join(root,edit.rel),'utf8') !== edit.next);
console.log('\nTHE NAXAL ARCHIVE - COMPACT OPINIONS REDESIGN');
console.log('Project: ' + root);
console.log('This update preserves your article content, images, dates, categories and URLs.');
for (const edit of changes) console.log('  UPDATE ' + edit.rel);
if (candidatePaths.length === 0) console.log('  NOTE: Old interview heading not found in src/components. If already renamed, nothing further is needed.');
if (dryRun) { console.log('\nDry run complete. Nothing was changed.'); process.exit(0); }
if (!changes.length) { console.log('\nAlready up to date. No files changed.'); process.exit(0); }
const stamp = new Date().toISOString().replace(/[:.]/g,'-') + '-' + crypto.randomBytes(3).toString('hex');
const backupRoot = path.join(path.dirname(root), path.basename(root) + '-opinions-backups',stamp);
const saved = [];
try {
  for (const edit of changes) {
    const from = path.join(root,edit.rel);
    const to = path.join(backupRoot,edit.rel);
    fs.mkdirSync(path.dirname(to),{recursive:true});
    fs.copyFileSync(from,to);
    saved.push(edit.rel);
  }
  fs.writeFileSync(path.join(backupRoot,'manifest.json'),JSON.stringify({project:root,files:saved,created:new Date().toISOString()},null,2));
  for (const edit of changes) fs.writeFileSync(path.join(root,edit.rel),edit.next,'utf8');
  console.log('\nLocal update complete.');
  console.log('Backup: ' + backupRoot);
  console.log('Next: npm.cmd run dev, then npm.cmd run build.');
  console.log('Nothing has been pushed to GitHub.');
} catch (error) {
  for (const rel of saved) {
    const old = path.join(backupRoot,rel);
    if (fs.existsSync(old)) fs.copyFileSync(old,path.join(root,rel));
  }
  console.error('Update failed and original files were restored: ' + error.message);
  process.exit(1);
}
