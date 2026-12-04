# Run from the PilotLWE project root after extracting this ZIP here.
# Non-destructive: adds one CSS import to your existing BaseLayout.
$ErrorActionPreference = 'Stop'
$layout = 'src/layouts/BaseLayout.astro'
$css = 'src/styles/history-footer-fix.css'
if (-not (Test-Path $layout)) { throw "Missing $layout. Run from the project folder containing package.json." }
if (-not (Test-Path $css)) { throw "Missing $css. Extract the src folder first." }
$content = Get-Content $layout -Raw
$importLine = "import '../styles/history-footer-fix.css';"
if ($content.Contains($importLine)) {
  Write-Host 'CSS import already present.'
} else {
  $matches = [regex]::Matches($content, '(?m)^import .+styles/.+;$')
  if ($matches.Count -eq 0) { throw 'No existing stylesheet import found. Add the new import manually to BaseLayout.astro.' }
  $last = $matches[$matches.Count - 1]
  $position = $last.Index + $last.Length
  $content = $content.Insert($position, "`n" + $importLine)
  [System.IO.File]::WriteAllText((Resolve-Path $layout), $content)
  Write-Host 'CSS import added after the existing styles.'
}
Write-Host 'Run npm.cmd run dev to check the changes.'
