THE NAXAL ARCHIVE - OPINIONS: INTERVIEWS FIRST

This patch changes ONLY:
  src/pages/articles/index.astro
  src/components/Header.astro

It does NOT replace the page or edit:
  src/components/ArchiveVideoCollection.astro
  src/data/archiveVideos.ts
  src/content/articles/
  public/images/articles/

Changes:
- Opinions page order: Introduction -> Interviews -> Articles & Analysis.
- Three interview cards per row on desktop, two on tablets, one on mobile.
- Opinions navigation dropdown: Interviews and Articles & Analysis.
- Both menu options navigate to anchors on the SAME Opinions page.
- Original article images, descriptions, quotes, video data and filters are retained.
- An automatic timestamped backup is created before modifying any file.

HOW TO INSTALL (VS CODE / WINDOWS)

1. Extract the ZIP into D:\PilotLWE so you have:
   D:\PilotLWE\opinions-interviews-first\install.cjs

2. Open D:\PilotLWE in VS Code. In Terminal, run:
   cd D:\PilotLWE
   node .\opinions-interviews-first\install.cjs --dry-run

3. If the dry run shows two files to update, apply it:
   node .\opinions-interviews-first\install.cjs

4. Start the local website:
   npm.cmd run dev

5. Open these addresses:
   http://localhost:4321/PilotLWE/articles/
   http://localhost:4321/PilotLWE/articles/#interviews
   http://localhost:4321/PilotLWE/articles/#articles

6. Check the Opinions dropdown in the top navigation.
   Confirm the interviews appear before articles and all covers still display.

7. Run the production build before committing:
   npm.cmd run build

8. ONLY AFTER LOCAL VERIFICATION:
   git add src/pages/articles/index.astro src/components/Header.astro
   git commit -m "Show interviews before articles and add Opinions submenu"
   git push origin main

NOTE: Do not rerun the old opinions-page-refresh installer. It replaces the
whole page and can remove the interview component.

If the dry run reports unexpected page structure, stop and share your latest
src/pages/articles/index.astro and src/components/Header.astro.
