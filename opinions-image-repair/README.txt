THE NAXAL ARCHIVE - RESTORE TWO OPINIONS ARTICLE IMAGES

This small patch fixes the green THE NAXAL ARCHIVE placeholders for:
- Who Stole Their Childhoods!
- Whose Liberation, After All!

It retains the original images shown in the previous Opinions design.
The installer changes only src/pages/articles/index.astro, optionally adds
an image field to the two article Markdown files if missing, and copies
missing original image files into public/images/articles/.

It does NOT replace the Opinions page or change quotes, headings, categories,
other images, other sections, or GitHub.
Existing image files and custom article cover fields are not overwritten.

1. Extract this ZIP into D:\PilotLWE so that D:\PilotLWE\opinions-image-repair exists.
2. Open VS Code terminal and run:

cd D:\PilotLWE
node .\opinions-image-repair\fix-images.cjs --dry-run
node .\opinions-image-repair\fix-images.cjs
npm.cmd run dev

3. Check http://localhost:4321/PilotLWE/articles/
4. Verify that both article cards display their original images.
5. Run npm.cmd run build before publishing.

If everything is correct:

git status
git add src/pages/articles/index.astro src/content/articles/who-stole-their-childhoods.md src/content/articles/whose-liberation-after-all.md public/images/articles/children-of-maoists.webp public/images/articles/whose-liberation.webp
git commit -m "Restore article cover images on Opinions page"
git push origin main

If an article Markdown file is absent, omit it from git add.
Backups of edited files are saved outside the project in:
D:\PilotLWE-opinions-image-backups\<timestamp>\
