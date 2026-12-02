# The Naxal Archive — Compact Opinions page

## What changes

- The page heading is reduced to a balanced editorial size: **Perspectives & Voices.**
- Removes the article-count tally (e.g. "05 PIECES IN THE ARCHIVE").
- Removes the oversized standalone **Seeds of Trust** featured block.
- All articles, including featured articles, now appear together in one consistent three-column grid.
- Removes the "More to explore" heading and large gap between sections.
- Keeps category filters (All, Opinions, News Desk, etc.) working.
- The "Who Stole Their Childhoods!" card shows an existing quote from the article in quotation marks, with attribution. The text is read from the Markdown body when available.
- Renames **Conversations after surrender.** to **Voices from Inside the Movement.** wherever the old heading is found in `src/components/*.astro`.
- Keeps existing article data, URLs, categories, covers, descriptions, dates and article detail pages unchanged.
- Uses cream, dark green and muted rust, with smaller headings and compact spacing.

## Apply in VS Code (Windows)

1. Extract this ZIP directly into `D:\PilotLWE` so you have `D:\PilotLWE\opinions-page-refresh\`.
2. Open `D:\PilotLWE` in VS Code and open **Terminal > New Terminal**.
3. Run:

   ```powershell
   cd D:\PilotLWE
   node .\opinions-page-refresh\install.cjs --dry-run
   node .\opinions-page-refresh\install.cjs
   npm.cmd run dev
   ```

4. Open `http://localhost:4321/PilotLWE/articles/`. Check that **Seeds of Trust** is one card among the others and the filters work.
5. Open `http://localhost:4321/PilotLWE/articles/who-stole-their-childhoods/` and confirm its article is unchanged. On the listing, its card should now display a quotation.
6. Check the video interviews section, where the heading should read **Voices from Inside the Movement.**
7. Run `npm.cmd run build` before committing.

## GitHub (only after local checks)

```powershell
git status
git add src/pages/articles/index.astro
# If install.cjs also changed ArchiveVideoCollection.astro:
git add src/components/ArchiveVideoCollection.astro
git commit -m "Improve Opinions layout and interview heading"
git push origin main
```

## Undo locally

```powershell
node .\opinions-page-refresh\restore-latest.cjs
```

The installer creates backups **outside the Git repository** in a sibling folder such as `D:\PilotLWE-opinions-backups\...`.
It makes no network requests and does not commit or push anything.

**Note:** If your local page has a substantially different structure, the installer stops without changing files. Share your current `src/pages/articles/index.astro` and the error so it can be adapted safely.
