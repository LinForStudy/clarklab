[CmdletBinding()]
param([string]$Server = "122.51.44.31", [string]$RemoteRoot = "/clark")

$ErrorActionPreference = "Stop"
$remote = "root@$Server"
$remoteLines = @(
    'set -u',
    'root="$1"; status=0',
    'report() { name="$1"; url="$2"; expected="$3"; code=$(curl -k -sS -o /dev/null -w ''%{http_code}'' --max-time 15 "$url" || true); if [ "$code" = "$expected" ]; then echo "PASS|$name|$code"; else echo "FAIL|$name|$code"; status=1; fi; }',
    'cd "$root"',
    'while IFS="|" read -r service state health; do if [ "$state" = "running" ] && { [ "$health" = "healthy" ] || [ -z "$health" ]; }; then echo "PASS|container:$service|$state/$health"; else echo "FAIL|container:$service|$state/$health"; status=1; fi; done < <(docker compose ps --format ''{{.Service}}|{{.State}}|{{.Health}}'')',
    'report "home" "https://clarklab.cn/" "200"',
    'report "notes" "https://clarklab.cn/notes/" "200"',
    'report "project-api" "http://127.0.0.1:8000/api/projects?limit=1" "200"',
    'report "api-ready" "http://127.0.0.1:8000/api/health/ready" "200"',
    'report "ask-index" "http://127.0.0.1:8000/api/knowledge/status" "200"',
    'report "dashboard-protected" "http://127.0.0.1:8000/api/analytics/admin/overview?range=7" "401"',
    'report "static-game" "https://clarklab.cn/night-of-blades/" "200"',
    'chunk=$(curl -fsS http://127.0.0.1:3000/notes/ 2>/dev/null | grep -oE ''/_next/static/chunks/[A-Za-z0-9_-]+\.js'' | head -n 1 || true)',
    'if [ -z "$chunk" ]; then echo "FAIL|next-static-reference|missing"; status=1; else report "next-static-reference" "https://clarklab.cn$chunk" "200"; fi',
    'exit "$status"'
)
$output = $remoteLines -join "`n" | ssh $remote "tr -d '\r' | bash -s -- '$RemoteRoot'"
$output | ForEach-Object {
    $parts = $_ -split '\|', 3
    if ($parts[0] -eq 'PASS') { Write-Host "✓ $($parts[1]): $($parts[2])" -ForegroundColor Green }
    elseif ($parts[0] -eq 'FAIL') { Write-Host "✗ $($parts[1]): $($parts[2])" -ForegroundColor Red }
    else { Write-Host $_ }
}
if ($LASTEXITCODE -ne 0) { throw "Production inspection found one or more failures." }
Write-Host "Production inspection passed." -ForegroundColor Green