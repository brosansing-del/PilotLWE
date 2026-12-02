# The Naxal Archive | Five downloadable documents

This package makes **all five uploaded PDF files** available for viewing and downloading in the website's History > Document Repository. The source PDFs are copied without altering their contents.

The website will display:

1. Hold High the Bright Red Banner of Marxism-Leninism-Maoism
2. Party Programme
3. Political Resolution
4. Party Constitution
5. Strategy & Tactics of the Indian Revolution

Each entry has **View PDF** (new browser tab) and **Download PDF** (save to the visitor's device).

## Important: local drive versus live website

You can keep the original PDFs anywhere on your D: drive. However, a static GitHub Pages website cannot access your personal D: drive. To let visitors download them, copies must be in your Astro project's `public/docs/` folder, and those copies must be published with the site. This package includes all five PDF copies in its `public/docs/` directory; the script copies them to your website project.

If you do not publish the PDF copies, the download links will work only in your local preview, not on the live website.

## A. Repository already installed (recommended for existing site)

1. Open your website's project root in VS Code. This is the folder containing `package.json` and `astro.config.mjs` (for example, `D:\thenaxalarchive` or `D:\PilotLWE`).
2. Extract the ZIP into that project root, keeping the `document-repository-five-downloads` folder intact.
3. In the VS Code terminal, run:

```powershell
node .\document-repository-five-downloads\update-downloads.cjs --dry-run
node .\document-repository-five-downloads\update-downloads.cjs
npm.cmd run build
npm.cmd run dev
```

The updater changes only:
- `src/data/historyDocuments.ts`
- `src/components/DocumentRepository.astro` (the archive context note)
- Five PDF files under `public/docs/`

It does **not** change the Header, History page, other website pages, or navigation. Existing changed files are backed up under `.document-repository-backups/`.

## B. If the Document Repository has not yet been installed

From the project root, run:

```powershell
node .\document-repository-five-downloads\install.cjs --dry-run
node .\document-repository-five-downloads\install.cjs
npm.cmd run build
npm.cmd run dev
```

The installer creates the repository page and adds a History dropdown link. If an earlier installation exists, use the updater in section A instead.

## C. Test the downloads locally

Open the site at the local URL shown by Astro, followed by `/history/documents/` (and any configured base path). For each of the five documents, click **View PDF** and **Download PDF**. Check that the downloaded file opens in a PDF reader.

## D. Publish to GitHub Pages

After checking publication rights and applicable laws for all five PDFs:

```powershell
git status
git add src/data/historyDocuments.ts src/components/DocumentRepository.astro public/docs/
git commit -m "Enable PDF downloads for five archive documents"
git push origin main
```

For a fresh install, also stage `src/pages/history/documents/index.astro` and `src/components/Header.astro` if they were created or changed. Once GitHub Actions finishes deploying, the PDF links will be live.

## Source file mapping

| Uploaded file | Website location |
| --- | --- |
| MLM-CPI(Maoist).pdf | public/docs/marxism-leninism-maoism-2004.pdf |
| Programme-CPI(Maoist).pdf | public/docs/party-programme-2004.pdf |
| PoliticalResolution-CPI(Maoist).pdf | public/docs/political-resolution-2004.pdf |
| Party ConstitutionCPI(Maoist).pdf | public/docs/party-constitution.pdf |
| StrategyTactics-CPI(Maoist).pdf | public/docs/strategy-tactics-indian-revolution-2004.pdf |

The repository presents these as primary-source historical records and does not endorse their views. Public publication is the editor's decision; confirm rights and legal requirements before pushing to a public repository. The website download switch is a technical feature, not a claim of legal or editorial clearance.
