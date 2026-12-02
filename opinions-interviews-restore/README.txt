THE NAXAL ARCHIVE - RESTORE INTERVIEW SECTION
==============================================

The compact Opinions page update accidentally removed the call to the existing
ArchiveVideoCollection component. This is a narrowly scoped repair.

Changes:
- Add the existing ArchiveVideoCollection import to src/pages/articles/index.astro.
- Render <ArchiveVideoCollection mode="interviews" /> below the Opinions article grid.
- Rename the interview heading to "Voices from Inside the Movement." only if the
  existing component still uses "Conversations after surrender."

DOES NOT replace article page markup, quotes, images, video data, URLs or other pages.

INSTALLATION (VS CODE, WINDOWS)
-------------------------------
1. Extract the ZIP into D:\PilotLWE, so the folder
   D:\PilotLWE\opinions-interviews-restore\ exists.
2. Open VS Code in D:\PilotLWE.
3. In the terminal run:

   cd D:\PilotLWE
   node .\opinions-interviews-restore\restore-interviews.cjs --dry-run
   node .\opinions-interviews-restore\restore-interviews.cjs
   npm.cmd run dev

4. Open http://localhost:4321/PilotLWE/articles/#interviews
5. Confirm "Voices from Inside the Movement" and existing video interview cards.
6. Confirm article covers and quote cards still appear above the interview section.
7. Run npm.cmd run build.

GITHUB (ONLY AFTER LOCAL CHECKS)
--------------------------------
   git status
   git add src/pages/articles/index.astro src/components/ArchiveVideoCollection.astro
   git commit -m "Restore interviews on Opinions page"
   git push origin main

The repair creates backups outside your repository, in a sibling folder named
PilotLWE-interviews-restore-backups. It does not commit or push anything.

MANUAL ALTERNATIVE
------------------
In src/pages/articles/index.astro add this import in the top --- block:
   import ArchiveVideoCollection from '../../components/ArchiveVideoCollection.astro';
Then, inside <main>, immediately before </main> add:
   <ArchiveVideoCollection mode="interviews" />

Do not replace the whole page. Do not delete or edit src/data/archiveVideos.ts.
