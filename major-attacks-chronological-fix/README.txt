MAJOR MAOIST ATTACKS — CHRONOLOGICAL ORDER FIX

What changes:
- Removes the 2004—2023 / Historical Chronology block.
- Removes the 15 incident profiles counter.
- Displays cards in chronological order (2004 to 2023).
- Removes the sort dropdown to keep the order consistent.
- Retains search, category filtering, cards, images and all other page content.
- Edits ONLY src/components/MajorMaoistAttacks.astro.

VS CODE / WINDOWS

1. Extract this ZIP into D:\PilotLWE. You should have:
   D:\PilotLWE\major-attacks-chronological-fix\install.cjs
2. Open the VS Code terminal in D:\PilotLWE.
3. Run:
   node .\major-attacks-chronological-fix\install.cjs --dry-run
   node .\major-attacks-chronological-fix\install.cjs
   npm.cmd run dev
4. Open http://localhost:4321/PilotLWE/data-visuals/major-incidents/
   Check: Koraput (2004) first, Aranpur (2023) last; no period badge or counter.
5. Run npm.cmd run build.
6. If everything looks right:
   git add src/components/MajorMaoistAttacks.astro
   git commit -m "Show Maoist attacks in chronological order"
   git push origin main

Backup is created automatically:
   src/components/MajorMaoistAttacks.astro.before-chronology-fix.bak

If the installer says your component differs from the original, do not replace it
blindly; share the current component for a precise patch.
