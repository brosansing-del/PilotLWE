/** The Naxal Archive: narrowly scoped quotation update for two Opinions articles. */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const root = process.cwd();
const dryRun = process.argv.includes('--dry-run');
const pageRel = 'src/pages/articles/index.astro';
const articleRel = 'src/content/articles/who-stole-their-childhoods.md';
const pagePath = path.join(root, pageRel);
const articlePath = path.join(root, articleRel);

const abort = (message) => {
  console.error('\nERROR: ' + message + '\nNothing changed.');
  process.exit(1);
};
if (!fs.existsSync(path.join(root, 'package.json'))) abort('Open the terminal in D:\\PilotLWE (the folder containing package.json).');
if (!fs.existsSync(pagePath)) abort('Missing src/pages/articles/index.astro. The compact Opinions layout must be installed first.');

const existing = fs.readFileSync(pagePath, 'utf8');
if (!existing.includes("getCollection('articles')") || !existing.includes('na-library-grid')) {
  abort('The Opinions page structure differs from the previous compact redesign. Share src/pages/articles/index.astro for a safe, targeted edit.');
}

const begin = 'const quoteFor = (item: Article) => {';
const start = existing.indexOf(begin);
if (start < 0) abort('Could not locate quoteFor() in the Opinions page. No edits were applied.');
const endMarker = '\n};';
const endStart = existing.indexOf(endMarker, start);
if (endStart < 0) abort('Could not safely locate the end of quoteFor().');
const end = endStart + endMarker.length;
const currentQuoteFunction = existing.slice(start, end);
if (!currentQuoteFunction.includes('who-stole-their-childhoods')) {
  abort('quoteFor() has been customised; refusing to overwrite it automatically.');
}

const updatedQuoteFunction = `const quoteFor = (item: Article) => {
  // Quote cards read the existing Markdown; Sameela's card shows a short excerpt.
  const id = item.id;
  if (id !== 'who-stole-their-childhoods' && id !== 'whose-liberation-after-all') return null;

  const body = String((item as any).body || '');
  const quotedLine = body.split(/\\r?\\n/).find(line => /^\\s*>\\s*[“"‘']/.test(line));
  if (quotedLine) {
    const raw = quotedLine.replace(/^\\s*>\\s*/, '').trim();
    const separator = raw.lastIndexOf(' — ');
    if (separator > -1) {
      const words = raw.slice(0, separator).trim();
      const credit = raw.slice(separator + 3)
        .replace(/,?\\s*as quoted in (?:the )?(?:supplied )?article\\.?$/i, '')
        .trim();

      if (id === 'whose-liberation-after-all') {
        const excerpt = words.match(/I wanted to keep the child, but that was not my decision to make/i);
        if (excerpt) return { words: '“' + excerpt[0] + '…”', credit: credit || 'Sameela, Narayanpur' };
      }
      return { words, credit };
    }
  }

  // Fallbacks are taken from the previously supplied article text.
  if (id === 'whose-liberation-after-all') {
    return {
      words: '“I wanted to keep the child, but that was not my decision to make…”',
      credit: 'Sameela, Narayanpur'
    };
  }
  return {
    words: '“I was 12 when I heard my ma was killed in an encounter. I never saw her. And I never understood why she left.”',
    credit: 'Badru'
  };
};`;

const replacement = updatedQuoteFunction;
const pageNext = existing.slice(0, start) + replacement + existing.slice(end);

const changes = [];
if (pageNext !== existing) changes.push({rel: pageRel, next: pageNext});

let articleMatches = 0;
if (fs.existsSync(articlePath)) {
  const article = fs.readFileSync(articlePath, 'utf8');
  const articleNext = article.replace(/,?\s+as quoted in the supplied article/gi, () => {
    articleMatches += 1;
    return '';
  });
  if (articleNext !== article) changes.push({rel: articleRel, next: articleNext});
}

console.log('\nTHE NAXAL ARCHIVE - OPINIONS QUOTATION FIX');
console.log('Project: ' + root);
console.log('  Whose Liberation, After All!: show Sameela quote in the listing card.');
console.log('  Who Stole Their Childhoods!: remove the extra attribution wording.');
for (const change of changes) console.log('  UPDATE ' + change.rel);
if (!fs.existsSync(articlePath)) console.log('  NOTE: Article Markdown not found at ' + articleRel + '; listing-page fix still applies.');
else console.log('  Article Markdown: ' + articleMatches + ' occurrence(s) of unwanted wording found.');
if (dryRun) {
  console.log('\nDry run complete. Nothing changed.');
  process.exit(0);
}
if (!changes.length) {
  console.log('\nAlready up to date. No files changed.');
  process.exit(0);
}

const stamp = new Date().toISOString().replace(/[:.]/g, '-') + '-' + crypto.randomBytes(3).toString('hex');
const backupRoot = path.join(path.dirname(root), path.basename(root) + '-opinions-quote-backups', stamp);
const saved = [];
try {
  for (const change of changes) {
    const backup = path.join(backupRoot, change.rel);
    fs.mkdirSync(path.dirname(backup), {recursive: true});
    fs.copyFileSync(path.join(root, change.rel), backup);
    saved.push(change.rel);
  }
  fs.writeFileSync(path.join(backupRoot, 'manifest.json'), JSON.stringify({project: root, files: saved, created: new Date().toISOString()}, null, 2));
  for (const change of changes) fs.writeFileSync(path.join(root, change.rel), change.next, 'utf8');
  console.log('\nUpdate applied. Backup saved to: ' + backupRoot);
  console.log('Run npm.cmd run dev and npm.cmd run build before committing.');
  console.log('No Git commands have been run.');
} catch (error) {
  for (const rel of saved) {
    const backup = path.join(backupRoot, rel);
    if (fs.existsSync(backup)) fs.copyFileSync(backup, path.join(root, rel));
  }
  console.error('Installation failed; backed-up files restored: ' + error.message);
  process.exit(1);
}
