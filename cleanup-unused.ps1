<#
  Cleans leftover patch/update folders out of the PilotLWE project root.

  SAFE BY DESIGN
  - Default run only LISTS what it would move. Nothing changes.
  - With -Apply it MOVES folders (does not delete) to a backup folder
    next to the project: ..\PilotLWE-cleanup-backup-<date>
  - It then runs "npm run build". If the build fails, everything is
    moved back automatically.
  - Only once you have checked the site do you delete the backup folder.

  USAGE (in PowerShell, from the project folder):
    powershell -ExecutionPolicy Bypass -File .\cleanup-unused.ps1          # preview
    powershell -ExecutionPolicy Bypass -File .\cleanup-unused.ps1 -Apply   # move + test build
#>
param([switch]$Apply)

$ErrorActionPreference = 'Stop'
$root = (Get-Location).Path

if (-not (Test-Path (Join-Path $root 'package.json'))) {
  Write-Host "Run this from the project folder (the one with package.json)." -ForegroundColor Red
  exit 1
}

# Folders the site, tools or Git need. Never touched.
$keep = @(
  '.astro', '.git', '.github', '.vscode', '.idea', '.netlify', '.vercel',
  'node_modules', 'public', 'src', 'dist', 'scripts', 'functions', 'netlify', 'api'
)

# If the site's source is NOT in src\ (srcDir set in astro.config, or no src folder),
# the top-level components/data/pages/... folders are the real ones: keep them too.
$config = Get-ChildItem $root -File -Filter 'astro.config.*' | Select-Object -First 1
$configText = if ($config) { [System.IO.File]::ReadAllText($config.FullName) } else { '' }
$usesSrc = (Test-Path (Join-Path $root 'src')) -and ($configText -notmatch 'srcDir')
if (-not $usesSrc) {
  Write-Host "Source code is not in src\ here, so top-level components/data/pages/layouts are kept." -ForegroundColor Yellow
  $keep += 'components', 'data', 'pages', 'layouts', 'styles', 'utils', 'lib', 'content', 'assets'
}

# Also keep any folder the config or package.json mentions by name.
$pkgText = [System.IO.File]::ReadAllText((Join-Path $root 'package.json'))

$candidates = Get-ChildItem $root -Directory -Force | Where-Object {
  $n = $_.Name
  ($keep -notcontains $n) -and
  ($configText -notmatch [regex]::Escape($n)) -and
  ($pkgText -notmatch [regex]::Escape($n))
}

# Top-level folders that src\ code imports from (e.g. "../../../data/...") are kept.
if ($usesSrc) {
  $exts = @('.astro', '.ts', '.js', '.mjs', '.tsx', '.jsx', '.md', '.mdx')
  $sb = New-Object System.Text.StringBuilder
  foreach ($f in (Get-ChildItem (Join-Path $root 'src') -Recurse -File -ErrorAction SilentlyContinue)) {
    if ($exts -contains $f.Extension.ToLower()) {
      [void]$sb.AppendLine([System.IO.File]::ReadAllText($f.FullName))
    }
  }
  $srcText = $sb.ToString()
  $candidates = $candidates | Where-Object {
    $srcText -notmatch ("\.\./" + [regex]::Escape($_.Name) + "/")
  }
}

if (-not $candidates) { Write-Host "Nothing to clean up." -ForegroundColor Green; exit 0 }

Write-Host "`nFolders not used by the site ($($candidates.Count)):" -ForegroundColor Cyan
$candidates | ForEach-Object { Write-Host "  $($_.Name)" }

if (-not $Apply) {
  Write-Host "`nPreview only - nothing was changed."
  Write-Host "To move them out and test the site, run again with -Apply." -ForegroundColor Cyan
  exit 0
}

$backup = Join-Path (Split-Path $root -Parent) ("PilotLWE-cleanup-backup-" + (Get-Date -Format 'yyyyMMdd-HHmm'))
New-Item -ItemType Directory -Path $backup | Out-Null
$moved = @()
foreach ($d in $candidates) {
  Move-Item -LiteralPath $d.FullName -Destination (Join-Path $backup $d.Name)
  $moved += $d.Name
}
Write-Host "`nMoved $($moved.Count) folders to:`n  $backup" -ForegroundColor Cyan

Write-Host "`nTesting the site build (npm run build)..." -ForegroundColor Cyan
& npm run build
if ($LASTEXITCODE -ne 0) {
  Write-Host "`nBuild FAILED - moving everything back." -ForegroundColor Red
  foreach ($n in $moved) { Move-Item -LiteralPath (Join-Path $backup $n) -Destination (Join-Path $root $n) }
  Remove-Item -LiteralPath $backup -Force
  Write-Host "Restored. Nothing was removed." -ForegroundColor Yellow
  exit 1
}

Write-Host "`nBuild OK. Check the site with: npm run dev" -ForegroundColor Green
Write-Host "When you're happy, delete this folder to remove them for good:`n  $backup" -ForegroundColor Green
