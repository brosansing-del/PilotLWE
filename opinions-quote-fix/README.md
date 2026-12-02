# The Naxal Archive — two Opinions quotation updates

This is a small follow-up to `PilotLWE-Opinions-Compact-Redesign.zip`. It does not replace the Opinions page or change any other website section.

## Changes

1. **Whose Liberation, After All!**: The Opinions listing card now shows a short quotation from the article's opening testimony, followed by `— Sameela, Narayanpur`:
   > “I wanted to keep the child, but that was not my decision to make…”
2. **Who Stole Their Childhoods!**: Removes the phrase `as quoted in the supplied article` from the article's Markdown attributions, while keeping the quoted text and named speakers. The Opinions card also strips the phrase when rendering its credit (so it does not reappear if the Markdown differs slightly).

The installer changes only:
- `src/pages/articles/index.astro`
- `src/content/articles/who-stole-their-childhoods.md` (if it exists and contains the phrase)

The full **Whose Liberation, After All!** article remains unchanged.

## Install in VS Code

1. Extract this ZIP into `D:\PilotLWE` so that the folder `D:\PilotLWE\opinions-quote-fix\` exists.
2. In VS Code, open Terminal > New Terminal and run:

   ```powershell
   cd D:\PilotLWE
   node .\opinions-quote-fix\install.cjs --dry-run
   node .\opinions-quote-fix\install.cjs
   npm.cmd run dev
   ```

3. Visit `http://localhost:4321/PilotLWE/articles/` and inspect the two cards.
4. Visit `http://localhost:4321/PilotLWE/articles/who-stole-their-childhoods/` and confirm the extra phrase is absent.
5. Run `npm.cmd run build` before committing.

## Commit to GitHub only after local review

```powershell
git status
git add src/pages/articles/index.astro src/content/articles/who-stole-their-childhoods.md
git commit -m "Improve article quotations in Opinions"
git push origin main
```

If the Markdown file does not exist locally, omit that path from `git add`.

## Safety and testing

- `--dry-run` shows proposed changes without writing files.
- Before editing, the installer saves original files in a dated backup folder outside your repository, e.g. `D:\PilotLWE-opinions-quote-backups\...`.
- Running the installer again is safe and should report `Already up to date`.
- No network requests, commits, or pushes are performed by the installer.
- If the existing Opinions page has a different structure, the installer stops without changing files.
- **Source note:** The opening Sameela quotation appears in the supplied *Whose liberation, after all!* document. The Badru and Raghu quotations in the current website Markdown were not found in the earlier *Children of the Maoists* Word document; verify their original source before public publication.

## Undo the most recent local update

```powershell
node .\opinions-quote-fix\restore-latest.cjs
```
