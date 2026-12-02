ROLL BACK MAJOR MAOIST ATTACKS — THE NAXAL ARCHIVE

Purpose: Remove the recent Major Maoist Attacks gallery additions and restore
Data & Visuals -> Major Incidents to its earlier statistics-only presentation.
Also remove the separate attack page and its menu link if they were installed.
Other website sections, content and existing charts are preserved.

INSTALL / RUN IN VS CODE (PowerShell):

1. Extract this ZIP to D:\PilotLWE.
   You should see D:\PilotLWE\rollback-major-attacks\rollback.cjs.

2. Open VS Code Terminal in D:\PilotLWE and run:

   cd D:\PilotLWE
   node .\rollback-major-attacks\rollback.cjs --dry-run

   Review the proposed edits and deletions. If correct, run:

   node .\rollback-major-attacks\rollback.cjs
   npm.cmd run build
   npm.cmd run dev

3. Verify:

   http://localhost:4321/PilotLWE/data-visuals/major-incidents/

   The original statistical charts should remain. No attack gallery should
   appear there, and no separate Maoist Attacks link should be in the menu.

4. Do NOT run older major-maoist-attacks installers again.

SAFETY:
- The script edits only the two affected website files and removes only
  known installer-generated files. It never runs git reset or git clean.
- If a gallery file has been modified by you, it is preserved.
- Backups are created under rollback-major-attacks/backups/ before edits.
- You can run --dry-run again afterward; it should report no changes.
- If the script stops with an ERROR, share the stated file for an exact fix.

DO NOT COMMIT UNTIL THE LOCAL WEBSITE LOOKS RIGHT.
