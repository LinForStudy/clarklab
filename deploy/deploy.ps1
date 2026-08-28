[CmdletBinding()]
param(
    [string]$Server = "122.51.44.31",
    [string]$RemotePath = "/clark/nginx/html"
)

$projectRoot = Split-Path -Parent $PSScriptRoot
$outDir = Join-Path $projectRoot "out"
$remote = "root@$Server"
$gameDirs = @("sprite-island", "star-card-camp", "knowledge-adventure-island", "three-kingdoms", "stay-alive-today", "today-can-fly", "night-of-blades", "sprite-island-godot", "image-gps-reader", "office-reader")

Push-Location $projectRoot
try {
    npm run build
    if ($LASTEXITCODE -ne 0) {
        throw "Build failed. Deployment cancelled; no files were uploaded."
    }

    if (-not (Test-Path (Join-Path $outDir "index.html"))) {
        throw "Build finished but out/index.html is missing. Deployment cancelled."
    }

    ssh $remote "mkdir -p '$RemotePath'"
    if ($LASTEXITCODE -ne 0) { throw "Unable to create the remote deployment directory." }

    if ($RemotePath -ne "/clark/nginx/html") {
        throw "Refusing to clean game directories outside the expected ClarkLab root: $RemotePath"
    }
    $remoteGameDirs = ($gameDirs | ForEach-Object { "'$RemotePath/$_'" }) -join " "
    ssh $remote "rm -rf $remoteGameDirs"
    if ($LASTEXITCODE -ne 0) { throw "Unable to clean old game deployment directories." }

    scp -r "$outDir\*" "${remote}:$RemotePath/"
    if ($LASTEXITCODE -ne 0) { throw "Upload failed." }

    Write-Host "Deployment completed: http://$Server/" -ForegroundColor Green
}
finally {
    Pop-Location
}