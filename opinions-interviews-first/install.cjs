/**
 * The Naxal Archive — Opinions: Interviews first, then Articles & Analysis.
 * Surgical patch only. Does not overwrite the page or its content.
 * Run from the Astro project root (D:\\PilotLWE).
 * Usage: node .\\opinions-interviews-first\\install.cjs --dry-run
 *        node .\\opinions-interviews-first\\install.cjs
 */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const root = process.cwd();
const dryRun = process.argv.includes('--dry-run');
const pageRel = 'src/pages/articles/index.astro';
const headerRel = 'src/components/Header.astro';
const interviewRel = 'src/components/ArchiveVideoCollection.astro';
const dataRel = 'src/data/archiveVideos.ts';
const fail = (message) => {
  console.error('\nERROR: ' + message + '\nNothing changed.');
  process.exit(1);
};
const read = (rel) => {
  const file = path.join(root, rel);
  if (!fs.existsSync(file)) fail('Missing ' + rel);
  return fs.readFileSync(file, 'utf8');
};
if (!fs.existsSync(path.join(root, 'package.json'))) fail('Open D:\\PilotLWE in VS Code and run this command from that project folder.');
const pageOriginal = read(pageRel);
const headerOriginal = read(headerRel);
const videoComponent = read(interviewRel);
read(dataRel); // Confirm that the existing video catalogue remains in place.
if (!pageOriginal.includes("getCollection('articles')") || !pageOriginal.includes('na-library-collection')) {
  fail('Opinions page structure is different. Share src/pages/articles/index.astro before making changes.');
}
if (!videoComponent.includes('av-interviews') || !videoComponent.includes('archiveVideos')) {
  fail('Interview component differs from the expected layout. No files changed.');
}

let page = pageOriginal;
const interviewTag = /<ArchiveVideoCollection\b[^>\r\n]*\bmode\s*=\s*['"]interviews['"][^>\r\n]*\/>/g;
const tags = [...page.matchAll(interviewTag)];
if (tags.length !== 1) fail('Expected exactly one existing interview section. Found ' + tags.length + '. Nothing changed.');

const sectionRegex = /<section\b(?=[^>]*\bclass\s*=\s*['"]na-library-collection['"])[^>]*>/g;
const sectionMatches = [...page.matchAll(sectionRegex)];
if (sectionMatches.length !== 1) fail('Expected one article collection section. Found ' + sectionMatches.length + '.');
if (!page.includes('class="na-library-shell"') || !page.includes('class="na-library-intro"')) {
  fail('The page shell or introduction differs from the expected Opinions design.');
}

// Move the existing interview component from below the article grid to above it.
// This is a move, not a second copy; all video data and cards remain untouched.
const interviewIndex = tags[0].index;
const articlesIndex = sectionMatches[0].index;
if (interviewIndex > articlesIndex) {
  const line = /^[ \t]*<ArchiveVideoCollection\b[^>\r\n]*\bmode\s*=\s*['"]interviews['"][^>\r\n]*\/>[ \t]*\r?\n?/gm;
  const lines = [...page.matchAll(line)];
  if (lines.length !== 1) fail('Cannot safely identify the interview component line.');
  page = page.replace(line, '');
  const sectionAfterRemoval = page.match(sectionRegex);
  if (!sectionAfterRemoval || sectionAfterRemoval.length !== 1) fail('Could not locate article section after moving interviews.');
  page = page.replace(sectionRegex, '<ArchiveVideoCollection mode="interviews" />\n\n      ' + sectionAfterRemoval[0]);
}

// Provide a reliable anchor for the Articles submenu without creating a new page.
page = page.replace(sectionRegex, (opening) => {
  if (/\bid\s*=/.test(opening)) {
    if (!/\bid\s*=\s*['"]articles['"]/.test(opening)) fail('Article collection already has a different id.');
    return opening;
  }
  return opening.replace(/<section\s+/, '<section id="articles" ');
});

// Reuse the existing article toolbar as a clean section heading.
const headingOld = /<span\s+class=['"]na-toolbar-label['"]>EXPLORE THE COLLECTION<\/span>/;
if (headingOld.test(page)) {
  page = page.replace(headingOld, '<h2 class="na-articles-heading">Articles &amp; Analysis</h2>');
} else if (!page.includes('class="na-articles-heading"')) {
  const toolbar = /<div class=['"]na-library-toolbar['"]>/;
  if (!toolbar.test(page)) fail('Could not locate the Articles toolbar to add its heading.');
  page = page.replace(toolbar, '<div class="na-library-toolbar">\n          <h2 class="na-articles-heading">Articles &amp; Analysis</h2>');
}

// CSS is scoped to Opinions; no other page or shared component is changed.
const styleMarker = '/* OPINIONS INTERVIEWS FIRST: LOCAL LAYOUT */';
if (!page.includes(styleMarker)) {
  const scopedCss = `
  ${styleMarker}
  .na-articles-heading{margin:0;color:#1c3028;font:500 clamp(27px,2.7vw,36px)/1.15 Georgia,serif;letter-spacing:-.035em;}
  .na-library-collection{scroll-margin-top:24px;}
  :global(.na-library .na-library-shell .av-interviews){background:transparent;border-top:0;padding:0 0 38px;scroll-margin-top:24px;}
  :global(.na-library .na-library-shell .av-interviews .av-shell){width:100%;max-width:none;margin:0;}
  :global(.na-library .na-library-shell .av-interviews .av-grid){grid-template-columns:repeat(3,minmax(0,1fr));}
  :global(.na-library .na-library-shell .av-interviews .av-section-head){margin-bottom:22px;}
  @media(max-width:960px){:global(.na-library .na-library-shell .av-interviews .av-grid){grid-template-columns:repeat(2,minmax(0,1fr));}}
  @media(max-width:700px){:global(.na-library .na-library-shell .av-interviews .av-grid){grid-template-columns:1fr;}:global(.na-library .na-library-shell .av-interviews){padding-bottom:26px;}}
`;
  const styleEnds = [...page.matchAll(/<\/style>/g)];
  if (styleEnds.length !== 1) fail('Expected one page-level style block.');
  page = page.replace('</style>', scopedCss + '</style>');
}

// Opinions dropdown uses the same existing classes and mobile behavior as History.
let header = headerOriginal;
const menuMarker = '<!-- OPINIONS DROPDOWN: INTERVIEWS AND ARTICLES -->';
const directOpinionsLink = /^[ \t]*<a\s+href=\{url\(['"]articles\/['"]\)\}[^>]*>\s*Opinions\s*<\/a>[ \t]*$/gm;
if (!header.includes(menuMarker)) {
  const oldLinks = [...header.matchAll(directOpinionsLink)];
  if (oldLinks.length !== 1) {
    if (header.includes("articles/#interviews") && header.includes("articles/#articles")) {
      // Already customized by the site editor; preserve their existing dropdown.
    } else {
      fail('Cannot safely locate the single Opinions navigation link in Header.astro.');
    }
  } else {
    const dropdown = `      ${menuMarker}
      <div class="nav-dropdown">
        <a class="nav-dropdown-trigger" href={url('articles/')}>Opinions</a>
        <div class="dropdown-menu background-menu">
          <div class="dropdown-label">OPINIONS</div>
          <a href={url('articles/#interviews')}>
            <span><strong>Interviews</strong><small>Conversations and firsthand accounts</small></span>
          </a>
          <a href={url('articles/#articles')}>
            <span><strong>Articles &amp; Analysis</strong><small>Opinions, reporting and perspectives</small></span>
          </a>
        </div>
      </div>`;
    header = header.replace(directOpinionsLink, dropdown);
  }
}

const updates = [];
if (page !== pageOriginal) updates.push({rel: pageRel, text: page});
if (header !== headerOriginal) updates.push({rel: headerRel, text: header});

// Safety checks on resulting content.
if ([...page.matchAll(interviewTag)].length !== 1) fail('Interview component must appear exactly once.');
const interviewPos = page.search(interviewTag);
const articlesPos = page.search(sectionRegex);
if (interviewPos < 0 || articlesPos < 0 || interviewPos > articlesPos) fail('Interviews must precede the article grid.');
if (!page.includes('id="articles"')) fail('Articles anchor was not created.');
if (header.includes(menuMarker) && (!header.includes("articles/#interviews") || !header.includes("articles/#articles"))) {
  fail('Opinions submenu links are missing.');
}

console.log('\nTHE NAXAL ARCHIVE — OPINIONS ORDER & SUBMENU');
console.log('Project: ' + root);
console.log('Page order: Introduction -> Interviews -> Articles & Analysis');
console.log('Opinions menu: Interviews | Articles & Analysis');
console.log('Preserved: video catalogue, thumbnails, images, quotations, filters, all other pages.');
if (!updates.length) console.log('Already up to date.');
for (const update of updates) console.log('  UPDATE ' + update.rel);
if (dryRun) { console.log('\nDry run finished. No files changed.'); process.exit(0); }
if (!updates.length) { console.log('\nNothing to update.'); process.exit(0); }

const stamp = new Date().toISOString().replace(/[:.]/g, '-') + '-' + crypto.randomBytes(3).toString('hex');
const backupRoot = path.join(path.dirname(root), path.basename(root) + '-opinions-order-backups', stamp);
try {
  for (const update of updates) {
    const backup = path.join(backupRoot, update.rel);
    fs.mkdirSync(path.dirname(backup), {recursive:true});
    fs.copyFileSync(path.join(root, update.rel), backup);
  }
  fs.writeFileSync(path.join(backupRoot, 'manifest.json'), JSON.stringify({root, files:updates.map(x=>x.rel), created:new Date().toISOString()},null,2));
  for (const update of updates) fs.writeFileSync(path.join(root, update.rel), update.text, 'utf8');
  console.log('\nApplied. Original files backed up at: ' + backupRoot);
  console.log('Preview: npm.cmd run dev -> http://localhost:4321/PilotLWE/articles/');
  console.log('No GitHub changes have been made.');
} catch (error) {
  for (const update of updates) {
    const backup = path.join(backupRoot, update.rel);
    if (fs.existsSync(backup)) fs.copyFileSync(backup, path.join(root, update.rel));
  }
  console.error('Installation failed; original files restored: ' + error.message);
  process.exit(1);
}
