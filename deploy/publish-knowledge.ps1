[CmdletBinding(SupportsShouldProcess)]
param(
    [Parameter(Mandatory)] [string]$Source,
    [string]$Server = "122.51.44.31",
    [string]$RemoteRoot = "/clark",
    [switch]$SkipSanitize,
    [switch]$ConfirmPublicContent
)

$ErrorActionPreference = "Stop"
if (-not $ConfirmPublicContent) { throw "Public-content action blocked. Review content/knowledge, then re-run with -ConfirmPublicContent." }
$projectRoot = Split-Path -Parent $PSScriptRoot
$knowledgeDir = Join-Path $projectRoot "content\knowledge"
$releaseId = Get-Date -Format "yyyyMMddHHmmss"
$archivePath = Join-Path $projectRoot ".deploy\clarklab-knowledge-$releaseId.zip"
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
if (-not (Test-Path -LiteralPath $Source)) { throw "Source directory was not found: $Source" }

Push-Location $projectRoot
try {
    if (-not $SkipSanitize) {
        & python server\scripts\sanitize_notes.py --source $Source --dest $knowledgeDir
        if ($LASTEXITCODE -ne 0) { throw "Sensitive-content sanitization failed." }
    }
    if (-not (Test-Path -LiteralPath $knowledgeDir)) { throw "Public knowledge directory is missing." }
    New-Item -ItemType Directory -Force -Path (Split-Path -Parent $archivePath) | Out-Null
    if (Test-Path -LiteralPath $archivePath) { Remove-Item -LiteralPath $archivePath -Force }

    New-PortableZip -Source $knowledgeDir -Destination $archivePath
    if (-not (Test-Path -LiteralPath $archivePath) -or (Get-Item -LiteralPath $archivePath).Length -lt 1KB) { throw "Knowledge archive is incomplete." }
    if (-not $PSCmdlet.ShouldProcess("https://$Server", "Publish sanitized knowledge release $releaseId and rebuild its index")) { return }
    & scp $archivePath "${remote}:$RemoteRoot/releases/knowledge-$releaseId.zip"
    if ($LASTEXITCODE -ne 0) { throw "Knowledge archive upload failed." }
    $remoteLines = @(
        'set -euo pipefail',
        'root="$1"; release_id="$2"; archive="$root/releases/knowledge-$release_id.zip"',
        'next="$root/content/knowledge.next-$release_id"; current="$root/content/knowledge"; backup="$root/content/knowledge.backup-$release_id"',
        'mkdir -p "$root/releases" "$root/content" "$next" "$root/backups"; test -f "$archive"',
        'unzip -tq "$archive" >/dev/null; unzip -q "$archive" -d "$next"; test -n "$(find "$next" -name ''*.md'' -print -quit)"',
        'cd "$root"; docker compose exec -T postgres pg_dump -U clarklab -d clarklab | gzip > "$root/backups/clarklab-pre-knowledge-$release_id.sql.gz"',
        'if [ -d "$current" ]; then mv "$current" "$backup"; fi; mv "$next" "$current"',
        'docker compose exec -T api python scripts/import_vault.py',
        'docker compose exec -T api python -m scripts.rebuild_index',
        'curl -fsS http://127.0.0.1:8000/api/health/content; curl -fsS http://127.0.0.1:8000/api/knowledge/status'
    )
    $remoteLines -join "`n" | ssh $remote "tr -d '\r' | bash -s -- '$RemoteRoot' '$releaseId'"
    if ($LASTEXITCODE -ne 0) { throw "Knowledge publish or index rebuild failed. The server database backup and prior knowledge directory were retained." }
    Write-Host "Knowledge publication completed: release=$releaseId" -ForegroundColor Green
} finally { Pop-Location }
