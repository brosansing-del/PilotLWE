/** Restore most recent Opinions-page installer backup. */
const fs = require('node:fs');
const path = require('node:path');
const root = process.cwd();
const dir = path.join(path.dirname(root),path.basename(root)+'-opinions-backups');
if (!fs.existsSync(dir)) { console.error('No Opinions backup folder found.'); process.exit(1); }
const entries = fs.readdirSync(dir).filter(name=>fs.existsSync(path.join(dir,name,'manifest.json'))).sort().reverse();
if (!entries.length) { console.error('No valid Opinions backups found.'); process.exit(1); }
const folder = path.join(dir,entries[0]);
const manifest = JSON.parse(fs.readFileSync(path.join(folder,'manifest.json'),'utf8'));
if (manifest.project !== root) { console.error('Backup belongs to a different project folder.'); process.exit(1); }
for (const rel of manifest.files) {
  const source = path.join(folder,rel);
  const dest = path.join(root,rel);
  fs.copyFileSync(source,dest);
  console.log('RESTORED ' + rel);
}
console.log('Restored latest Opinions backup: ' + folder);
