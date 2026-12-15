param(
  [string]$ReleaseName = "Amaanity_Release_$(Get-Date -Format yyyyMMdd)_$(git rev-parse --short HEAD)",
  [switch]$AllAssets,
  [string]$PreviousArchive = ""
)
$ErrorActionPreference = 'Stop'
$repo = Resolve-Path (Join-Path $PSScriptRoot '..')
Push-Location $repo
try {
  npm run check
  if ($LASTEXITCODE -ne 0) { throw 'Checks failed' }
  npm run build
  if ($LASTEXITCODE -ne 0) { throw 'Build failed' }
  npx tsx scripts/check-preview.ts
  if ($LASTEXITCODE -ne 0) { throw 'Route and asset checks failed' }
  New-Item -ItemType Directory -Force work | Out-Null
  $archive = Join-Path (Resolve-Path work) "$ReleaseName.zip"
  $packageArgs = @('scripts/package-hostinger-update.py', $archive)
  if ($AllAssets) { $packageArgs += '--all' }
  python @packageArgs
  if ($LASTEXITCODE -ne 0) { throw 'Packaging failed' }
  $sha = (Get-FileHash -LiteralPath $archive -Algorithm SHA256).Hash.ToLowerInvariant()
  $manifest = [ordered]@{ release = $ReleaseName; commit = (git rev-parse HEAD).Trim(); archive = $archive; sha256 = $sha; previousArchive = $PreviousArchive; createdUtc = (Get-Date).ToUniversalTime().ToString('o'); files = (python -c "import zipfile,sys; print(len(zipfile.ZipFile(sys.argv[1]).namelist()))" $archive) }
  $manifestPath = Join-Path (Resolve-Path work) "$ReleaseName.manifest.json"
  $manifest | ConvertTo-Json -Depth 3 | Set-Content -Encoding utf8 $manifestPath
  Write-Host "Release ready: $archive"
  Write-Host "SHA-256: $sha"
  if ($PreviousArchive) { Write-Host "Rollback: extract $PreviousArchive in public_html, replacing matching files." }
} finally { Pop-Location }
