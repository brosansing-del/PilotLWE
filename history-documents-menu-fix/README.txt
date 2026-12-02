THE NAXAL ARCHIVE - HISTORY > DOCUMENT REPOSITORY MENU REPAIR

Problem: The five-PDF updater did not modify Header.astro, so the Document
Repository link may be missing from the History dropdown.

1. Extract this ZIP to D:\PilotLWE so this folder exists:
   D:\PilotLWE\history-documents-menu-fix\

2. Open the D:\PilotLWE folder in VS Code and run in its terminal:

   cd D:\PilotLWE
   node .\history-documents-menu-fix\fix-menu.cjs --dry-run
   node .\history-documents-menu-fix\fix-menu.cjs
   npm.cmd run build
   npm.cmd run dev

3. Check the History dropdown and open:
   http://localhost:4321/PilotLWE/history/documents/

4. Verify the five documents, search, category filter, View PDF and Download PDF.

The script preserves all existing History dropdown links. It adds one entry
for Document Repository, without creating a separate main navigation tab.
It creates the repository page, data, component, and PDFs ONLY IF MISSING;
existing content is never overwritten. Header.astro is backed up before editing.
It is safe to run the script again (no duplicate links).

If the History menu is still unchanged, search your project in VS Code
(Ctrl+Shift+F) for 'Historical Evolution' or 'nav-dropdown-trigger' to find
whether a different header component is actually rendered.

Do not commit until the local build and page checks pass. When ready:
   git status
   git add src/components/Header.astro src/pages/history/documents/ src/components/DocumentRepository.astro src/data/historyDocuments.ts public/docs/
   git commit -m "Add Document Repository to History navigation"
   git push origin main

Review rights and applicable requirements before publishing PDF copies.
