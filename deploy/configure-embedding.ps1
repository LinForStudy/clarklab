[CmdletBinding()]
param(
    [string]$Server = "122.51.44.31",
    [string]$RemoteAppPath = "/clark",
    [Parameter(Mandatory = $true)][string]$EmbeddingBaseUrl,
    [Parameter(Mandatory = $true)][string]$EmbeddingApiKey,
    [Parameter(Mandatory = $true)][string]$EmbeddingModel,
    [Parameter(Mandatory = $true)][int]$EmbeddingDimension,
    [switch]$SkipRebuild
)

$ErrorActionPreference = "Stop"
$remote = "root@$Server"
$tempEnv = Join-Path ([System.IO.Path]::GetTempPath()) ("clark-embedding-{0}.env" -f ([Guid]::NewGuid().ToString("N")))
$remoteTempEnv = "/tmp/clark-embedding.env"

function Assert-NoNewline([string]$Name, [string]$Value) {
    if ($Value -match "[\r\n]") {
        throw "$Name must not contain newlines."
    }
}

Assert-NoNewline "EmbeddingBaseUrl" $EmbeddingBaseUrl
Assert-NoNewline "EmbeddingApiKey" $EmbeddingApiKey
Assert-NoNewline "EmbeddingModel" $EmbeddingModel

$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
$envContent = @(
    "EMBEDDING_PROVIDER=openai_compatible",
    "EMBEDDING_BASE_URL=$EmbeddingBaseUrl",
    "EMBEDDING_API_KEY=$EmbeddingApiKey",
    "EMBEDDING_MODEL=$EmbeddingModel",
    "EMBEDDING_DIMENSION=$EmbeddingDimension"
) -join "`n"

try {
    [System.IO.File]::WriteAllText($tempEnv, $envContent + "`n", $utf8NoBom)

    scp $tempEnv "${remote}:$remoteTempEnv"
    if ($LASTEXITCODE -ne 0) { throw "Unable to upload temporary embedding configuration." }

    $rebuildFlag = if ($SkipRebuild) { "0" } else { "1" }
    $remoteCommand = @"
set -euo pipefail
cd '$RemoteAppPath'
python3 - <<'PY'
from pathlib import Path

env_path = Path('.env')
patch_path = Path('$remoteTempEnv')
updates = {}
for raw in patch_path.read_text(encoding='utf-8').splitlines():
    if not raw.strip() or raw.lstrip().startswith('#'):
        continue
    key, value = raw.split('=', 1)
    updates[key] = value

lines = env_path.read_text(encoding='utf-8').splitlines() if env_path.exists() else []
seen = set()
out = []
for line in lines:
    if '=' in line and not line.lstrip().startswith('#'):
        key = line.split('=', 1)[0]
        if key in updates:
            out.append(f'{key}={updates[key]}')
            seen.add(key)
            continue
    out.append(line)
for key, value in updates.items():
    if key not in seen:
        out.append(f'{key}={value}')
env_path.write_text('\n'.join(out).rstrip() + '\n', encoding='utf-8')
patch_path.unlink(missing_ok=True)
PY

docker compose exec -T postgres psql -U clarklab -d clarklab -v ON_ERROR_STOP=1 <<'SQL'
DELETE FROM ai_references;
DELETE FROM knowledge_chunks;
UPDATE articles SET index_status = 'pending', indexed_at = NULL, index_error = NULL;
DROP INDEX IF EXISTS ix_knowledge_chunks_embedding_cosine;
ALTER TABLE knowledge_chunks ALTER COLUMN embedding TYPE vector($EmbeddingDimension);
CREATE INDEX IF NOT EXISTS ix_knowledge_chunks_embedding_cosine
  ON knowledge_chunks USING hnsw (embedding vector_cosine_ops);
SQL

docker compose up -d --force-recreate api
if [ '$rebuildFlag' = '1' ]; then
  docker compose exec -T api env PYTHONPATH=/app python scripts/rebuild_index.py
fi
curl -s http://127.0.0.1:8000/api/knowledge/status
"@

    ssh $remote $remoteCommand
    if ($LASTEXITCODE -ne 0) { throw "Remote embedding configuration failed." }
}
finally {
    if (Test-Path -LiteralPath $tempEnv) {
        Remove-Item -Force -LiteralPath $tempEnv
    }
}