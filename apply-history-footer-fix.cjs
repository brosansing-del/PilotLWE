/* Targeted in-place fix. Run from PilotLWE root: node apply-history-footer-fix.cjs */
const fs = require('node:fs');
const path = require('node:path');

const root = process.cwd();
const historyPath = path.join(root, 'src', 'pages', 'history', 'index.astro');
const cssPath = path.join(root, 'src', 'styles', 'global.css');
if (!fs.existsSync(historyPath) || !fs.existsSync(cssPath)) {
  console.error('Could not find src/pages/history/index.astro or src/styles/global.css.');
  console.error('Open the PilotLWE project root in VS Code, then run: node apply-history-footer-fix.cjs');
  process.exit(1);
}

function backup(filename) {
  const backupName = filename + '.before-footer-fix.bak';
  if (!fs.existsSync(backupName)) fs.copyFileSync(filename, backupName);
}
let history = fs.readFileSync(historyPath, 'utf8');
let css = fs.readFileSync(cssPath, 'utf8');
const originalHistory = history;
const originalCss = css;

// Fix the actual old History layout declarations, not an unrelated parent wrapper.
history = history.replace(/\.museum-history\s*\{[^}]*\}/g, (rule) => rule
  .replace(/min-height\s*:\s*70vh\s*;/g, 'min-height:0;')
  .replace(/padding\s*:\s*30px\s+0\s+90px\s*;?/g, 'padding:30px 0 12px;')
  .replace(/padding\s*:\s*18px\s+0\s+54px\s*;?/g, 'padding:18px 0 10px;')
);

const start = '/* NA-FOOTER-DIRECT-FIX-2026-12-04 START */';
const end = '/* NA-FOOTER-DIRECT-FIX-2026-12-04 END */';
const patch = `
${start}
/* No artificial height or bottom padding below the final History paragraph. */
body .museum-history { min-height: 0 !important; padding-bottom: 12px !important; margin-bottom: 0 !important; }
body .museum-history .mh-shell,
body .museum-history .mh-organisation,
body .museum-history .po-museum,
body .museum-history .po-reading { min-height: 0 !important; padding-bottom: 0 !important; margin-bottom: 0 !important; }
body .museum-history .po-reading > .po-article:last-child,
body .museum-history .po-reading > .po-article:last-of-type { padding-bottom: 0 !important; margin-bottom: 0 !important; border-bottom: none !important; }
body .museum-history .po-reading > .po-article:last-child .po-body p:last-child,
body .museum-history .po-reading > .po-article:last-of-type .po-body p:last-child { margin-bottom: 0 !important; }
/* Footer colours and density, applied to the real footer on every page. */
body .site-footer { background: #23372f !important; color: #f8f1e7 !important; border-top: 1px solid #ac8068 !important; margin-top: 0 !important; padding: 24px max(20px, 3vw) !important; box-shadow: none !important; }
body .site-footer :is(h1,h2,h3,h4,strong) { color: #fff9f1 !important; }
body .site-footer :is(p,small,span) { color: #e2ddd2 !important; }
body .site-footer a { color: #f0c4a5 !important; }
body .site-footer a:hover,body .site-footer a:focus-visible { color: #fff9f1 !important; }
@media(max-width:700px) {
  body .museum-history { padding-bottom: 10px !important; }
  body .site-footer { padding: 20px 16px !important; }
}
${end}
`;
const startIndex = css.indexOf(start);
if (startIndex !== -1) {
  const endIndex = css.indexOf(end, startIndex);
  if (endIndex === -1) { console.error('An unfinished previous fix was found; no files changed.'); process.exit(1); }
  css = css.slice(0, startIndex) + css.slice(endIndex + end.length);
}
css = css.trimEnd() + '\n' + patch;
if (history === originalHistory && css === originalCss) { console.log('The fix is already present.'); process.exit(0); }
backup(historyPath);
backup(cssPath);
fs.writeFileSync(historyPath, history);
fs.writeFileSync(cssPath, css);
console.log('Updated:',path.relative(root,historyPath));
console.log('Updated:',path.relative(root,cssPath));
console.log('Original backups saved as *.before-footer-fix.bak');
console.log('Run npm.cmd run dev, refresh History, then commit the two changed files.');
