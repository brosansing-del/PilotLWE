THE NAXAL ARCHIVE - MAJOR MAOIST ATTACKS - COMPLETE CHRONOLOGICAL FIX

This single package fixes the error:
ERROR: src/components/MajorMaoistAttacks.astro was not found.

It installs the missing component, 15 incident records, and the 15 editorial SVG illustrations,
then adds the component to your existing Major Incidents page if needed.

The gallery is already in chronological order (oldest to newest) and does not show the
"2004-2023 / Historical chronology" badge, "15 incident profiles" counter, or date sorting dropdown.
Search and category filtering are retained. Other pages and the existing Major Incidents
statistical component are not replaced.

INSTALL (VS Code PowerShell)
1. Extract the ZIP into D:\PilotLWE so D:\PilotLWE\major-attacks-complete-fix\install.cjs exists.
2. Open a terminal in D:\PilotLWE.
3. Run:
   node .\major-attacks-complete-fix\install.cjs --dry-run
   node .\major-attacks-complete-fix\install.cjs
   npm.cmd run build
   npm.cmd run dev
4. Open http://localhost:4321/PilotLWE/data-visuals/major-incidents/
   (or the URL shown by Astro if your base path is different).

If the installer reports an unexpected page structure, it changes nothing. Please share
src/pages/data-visuals/major-incidents.astro for a safe targeted fix.
If you already have a customized MajorMaoistAttacks.astro, the installer will not overwrite it.

EDITING INCIDENTS: src/data/majorMaoistAttacks.ts
ILLUSTRATIONS: public/images/maoist-attacks/

After local review:
  git add src/pages/data-visuals/major-incidents.astro src/components/MajorMaoistAttacks.astro src/data/majorMaoistAttacks.ts public/images/maoist-attacks
  git commit -m "Install chronological major Maoist attacks gallery"
  git push origin main

Incident data is transcribed from the editor-provided source and has not been independently
fact-checked. Illustrations are not photographs of the specific incidents.
