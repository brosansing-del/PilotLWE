/** Restore files from the latest local Opinions quote backup (no Git operations). */
const fs = require('node:fs');
const path = require('node:path');
const root = process.cwd();
const backups = path.join(path.dirname(root), path.basename(root) + '-opinions-quote-backups');
if (!fs.existsSync(backups)) { console.error('No Opinions quote backups found.'); process.exit(1); }
const folders = fs.readdirSync(backups).filter(name => fs.existsSync(path.join(backups,name,'manifest.json'))).sort().reverse();
if (!folders.length) { console.error('No complete backup manifests found.'); process.exit(1); }
const folder = path.join(backups,folders[0]);
const manifest = JSON.parse(fs.readFileSync(path.join(folder,'manifest.json'),'utf8'));
if (path.resolve(manifest.project) !== path.resolve(root)) { console.error('Backup project path mismatch.'); process.exit(1); }
for (const rel of manifest.files) {
  const original = path.join(folder,rel);
  const destination = path.join(root,rel);
  if (!fs.existsSync(original)) { console.error('Missing backup: '+original); process.exit(1); }
  fs.mkdirSync(path.dirname(destination),{recursive:true});
  fs.copyFileSync(original,destination);
  console.log('RESTORED '+rel);
}
console.log('Restored from '+folder);
