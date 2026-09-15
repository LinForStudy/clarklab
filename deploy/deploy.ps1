[CmdletBinding(SupportsShouldProcess)]
param(
    [string]$Server = "122.51.44.31",
    [string]$RemoteRoot = "/clark",
    [ValidateRange(2, 20)] [int]$KeepWebReleases = 5,
    [switch]$SkipDatabaseBackup,
    [switch]$ValidateOnly
)

$ErrorActionPreference = "Stop"
$projectRoot = Split-Path -Parent $PSScriptRoot
$releaseId = Get-Date -Format "yyyyMMddHHmmss"
$deployDir = Join-Path $projectRoot ".deploy"
$archivePath = Join-Path $deployDir "clarklab-web-$releaseId.zip"
$remote = "root@$Server"
function New-PortableZip([string]$Source, [string]$Destination) {
    Add-Type -AssemblyName System.IO.Compression
    Add-Type -AssemblyName System.IO.Compression.FileSystem
    $zip = [System.IO.Compression.ZipFile]::Open($Destination, [System.IO.Compression.ZipArchiveMode]::Create)
    try {
        Get-ChildItem -LiteralPath $Source -Force -Recurse -File | ForEach-Object {
            $relative = $_.FullName.Substring($Source.TrimEnd("\", "/").Length).TrimStart("\", "/").Replace("\", "/")
            [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $_.FullName, $relative, [System.IO.Compression.CompressionLevel]::Fastest) | Out-Null
        }
    } finally { $zip.Dispose() }
}

function Invoke-Checked([string]$Label, [scriptblock]$Action) {
    Write-Host $Label -ForegroundColor Cyan
    & $Action
    if ($LASTEXITCODE -ne 0) { throw "$Label failed." }
}

Push-Location $projectRoot
try {
    Write-Host "Working tree (all shown changes are included in this Web release):" -ForegroundColor Yellow
    git status --short
    Invoke-Checked "Running production build" { npm run build }
    Invoke-Checked "Running lint" { npm run lint }

    $standalone = Join-Path $projectRoot ".next\standalone"
    if (-not (Test-Path -LiteralPath (Join-Path $standalone "server.js"))) { throw "Standalone server.js was not produced." }
    New-Item -ItemType Directory -Force -Path (Join-Path $standalone ".next\cache") | Out-Null
    New-Item -ItemType Directory -Force -Path $deployDir | Out-Null
    if (Test-Path -LiteralPath $archivePath) { Remove-Item -LiteralPath $archivePath -Force }
    Write-Host "Creating Web release archive" -ForegroundColor Cyan
    New-PortableZip -Source $standalone -Destination $archivePath
    if (-not (Test-Path -LiteralPath $archivePath) -or (Get-Item -LiteralPath $archivePath).Length -lt 1MB) { throw "Web release archive is incomplete." }
    Invoke-Checked "Validating Web release archive" { [System.IO.Compression.ZipFile]::OpenRead($archivePath).Dispose() }
    if ($ValidateOnly) { Write-Host "Validation completed. No production changes were made: $archivePath" -ForegroundColor Green; return }
    if (-not $PSCmdlet.ShouldProcess("https://$Server", "Publish Web release $releaseId")) { return }

    Invoke-Checked "Uploading Web release archive" { scp $archivePath "${remote}:$RemoteRoot/releases/web-$releaseId.zip" }
    $backupFlag = if ($SkipDatabaseBackup) { "0" } else { "1" }
    $remoteLines = @(
        'set -euo pipefail',
        'root="$1"; release_id="$2"; backup_db="$3"; keep="$4"',
        'release="$root/releases/web-$release_id"; archive="$root/releases/web-$release_id.zip"',
        'current="$root/web"; web_backup="$root/web.backup-$release_id"',
        'static_root="$root/nginx/html/_next"; static_current="$static_root/static"; static_backup="$static_root/static.backup-$release_id"',
        'public_root="$root/nginx/html"; public_backup="$public_root/public.backup-$release_id"',
        'rollback() {',
        '  echo "Release validation failed; restoring previous Web release." >&2',
        '  if [ -L "$current" ] || [ -e "$current" ]; then mv "$current" "$root/web.failed-$release_id"; fi',
        '  if [ -e "$web_backup" ]; then mv "$web_backup" "$current"; fi',
        '  if [ -d "$static_current" ]; then mv "$static_current" "$static_root/static.failed-$release_id"; fi',
        '  if [ -d "$static_backup" ]; then mv "$static_backup" "$static_current"; fi',
        '  if [ -d "$public_backup" ]; then rsync -a --delete --exclude="/_next" "$public_backup/" "$public_root/"; rm -rf "$public_backup"; fi',
        '  cd "$root" && docker compose up -d --force-recreate web',
        '}',
        'trap rollback ERR',
        'mkdir -p "$root/releases" "$static_root"',
        'test -f "$archive"; unzip -tq "$archive" >/dev/null; mkdir "$release"; unzip -q "$archive" -d "$release"',
        'test -f "$release/server.js"; test -d "$release/.next/static"; mkdir -p "$release/.next/cache"',
        'if [ "$backup_db" = "1" ]; then mkdir -p "$root/backups"; cd "$root"; docker compose exec -T postgres pg_dump -U clarklab -d clarklab < /dev/null | gzip > "$root/backups/clarklab-pre-web-$release_id.sql.gz"; fi',
        'if [ -e "$current" ]; then mv "$current" "$web_backup"; fi; ln -s "$release" "$current"',
        'if [ -d "$static_current" ]; then mv "$static_current" "$static_backup"; fi; cp -a "$release/.next/static" "$static_current"',
        'rsync -a --exclude="/_next" "$public_root/" "$public_backup/" 2>/dev/null; rsync -a --delete --exclude="/_next" "$release/public/" "$public_root/"',
        'cd "$root"; docker compose up -d --force-recreate web; sleep 5',
        'curl -fsS -o /dev/null http://127.0.0.1:3000/; curl -fsS -o /dev/null http://127.0.0.1:3000/notes/',
        'curl -fsS -o /dev/null http://127.0.0.1:8000/api/health/ready; curl -fsS -o /dev/null http://127.0.0.1:8000/api/knowledge/status',
        "chunk=`$(curl -fsS http://127.0.0.1:3000/notes/ | grep -oE '/_next/static/chunks/[A-Za-z0-9_.-]+\.js' | head -n 1); test -n `"`$chunk`"; curl -fsS -o /dev/null `"https://clarklab.cn`$chunk`"",
        'python3 - "$root" "$keep" <<''PY''',
        'from pathlib import Path',
        'import re, shutil, sys',
        'root = Path(sys.argv[1]); keep = int(sys.argv[2])',
        'for base, pattern in ((root / "releases", re.compile(r"^web-\\d{14}$")), (root, re.compile(r"^web\\.backup-\\d{14}$")), (root / "nginx/html/_next", re.compile(r"^static\\.backup-\\d{14}$")), (root / "nginx/html", re.compile(r"^public\\.backup-\\d{14}$"))):',
        '    candidates = sorted((p for p in base.iterdir() if pattern.fullmatch(p.name)), key=lambda p: p.name, reverse=True)',
        '    for item in candidates[keep:]:',
        '        if item.is_symlink() or item.is_file(): item.unlink()',
        '        else: shutil.rmtree(item)',
        'PY',
        'trap - ERR; echo "release=$release_id verified"'
    )
    $remoteLines -join "`n" | ssh $remote "tr -d '\r' | sed '1s/^\xEF\xBB\xBF//' | bash -s -- '$RemoteRoot' '$releaseId' '$backupFlag' '$KeepWebReleases'"
    if ($LASTEXITCODE -ne 0) { throw "Production release failed; automatic rollback was attempted." }
    Write-Host "Deployment completed: https://clarklab.cn/ release=$releaseId" -ForegroundColor Green
}
finally { Pop-Location }