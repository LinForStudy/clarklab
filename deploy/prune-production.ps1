[CmdletBinding(SupportsShouldProcess)]
param(
    [string]$Server = "122.51.44.31",
    [string]$RemoteRoot = "/clark",
    [ValidateRange(2, 20)] [int]$KeepWebReleases = 5,
    [ValidateRange(3, 36)] [int]$KeepDatabaseBackups = 12,
    [switch]$Apply
)

$ErrorActionPreference = "Stop"
$remote = "root@$Server"
$mode = if ($Apply) { "apply" } else { "report" }
if ($Apply -and -not $PSCmdlet.ShouldProcess("https://$Server", "Delete only named, surplus ClarkLab release and backup files")) { return }
$remoteLines = @(
    'set -euo pipefail',
    'root="$1"; keep_web="$2"; keep_db="$3"; mode="$4"',
    'python3 - "$root" "$keep_web" "$keep_db" "$mode" <<''PY''',
    'from pathlib import Path',
    'import re, shutil, sys',
    'root = Path(sys.argv[1]); keep_web = int(sys.argv[2]); keep_db = int(sys.argv[3]); mode = sys.argv[4]',
    'groups = [',
    '    (root / "releases", re.compile(r"^web-\\d{14}$"), keep_web),',
    '    (root, re.compile(r"^web\\.(?:backup|failed)-\\d{14}$"), keep_web),',
    '    (root / "nginx/html/_next", re.compile(r"^static\\.(?:backup|failed)-\\d{14}$"), keep_web),',
    '    (root / "backups", re.compile(r"^clarklab-.*-\\d{14}\\.sql\\.gz$"), keep_db),',
    ']',
    'for base, pattern, keep in groups:',
    '    if not base.exists(): continue',
    '    items = sorted((p for p in base.iterdir() if pattern.fullmatch(p.name)), key=lambda p: p.name, reverse=True)',
    '    for item in items[keep:]:',
    '        print(f"CANDIDATE|{item}")',
    '        if mode == "apply":',
    '            if item.is_symlink() or item.is_file(): item.unlink()',
    '            else: shutil.rmtree(item)',
    '            print(f"REMOVED|{item}")',
    'PY'
)
$output = $remoteLines -join "`n" | ssh $remote "tr -d '\r' | bash -s -- '$RemoteRoot' '$KeepWebReleases' '$KeepDatabaseBackups' '$mode'"
if ($LASTEXITCODE -ne 0) { throw "Unable to inspect or prune production release history." }
if (-not $output) { Write-Host "No surplus release or backup files were found." -ForegroundColor Green; return }
$output | ForEach-Object {
    $parts = $_ -split '\|', 2
    if ($parts[0] -eq 'REMOVED') { Write-Host "Removed $($parts[1])" -ForegroundColor Yellow }
    else { Write-Host "Candidate $($parts[1])" -ForegroundColor Cyan }
}
if (-not $Apply) { Write-Host "No files were deleted. Re-run with -Apply only after reviewing these candidates." -ForegroundColor Yellow }