Fix GitHub Pages base path for brosansing-del/PilotLWE

1. Back up the existing astro.config.mjs in the project root.
2. Copy this astro.config.mjs to the PROJECT ROOT (same directory as package.json).
3. Check locally with: npm.cmd run dev
4. Run a build if possible: npm.cmd run build
5. Commit and push the change to the main branch.
6. Check Actions and https://brosansing-del.github.io/PilotLWE/

This patch changes only the Astro base path from /thenaxalarchive/ to /PilotLWE/.
Only apply if the intended public URL is /PilotLWE/ rather than a separate deployment under /thenaxalarchive/.
