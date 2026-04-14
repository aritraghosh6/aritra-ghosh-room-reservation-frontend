# RoomReserve frontend: paths with "&" (e.g. "ROOM & RESOURCE") break Windows cmd used by npm/ng.
# Run all npm commands through this script so the project is accessed via a drive letter (no "&").
# Usage:  powershell -ExecutionPolicy Bypass -File .\dev.ps1 install
#         powershell -ExecutionPolicy Bypass -File .\dev.ps1 start
$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$NpmArgs = @($args)
if ($NpmArgs.Count -eq 0) {
    Write-Host 'Usage: powershell -ExecutionPolicy Bypass -File .\dev.ps1 <npm arguments>' -ForegroundColor Yellow
    Write-Host 'Example: powershell -ExecutionPolicy Bypass -File .\dev.ps1 install' -ForegroundColor Yellow
    Write-Host '         powershell -ExecutionPolicy Bypass -File .\dev.ps1 start' -ForegroundColor Yellow
    exit 1
}

function Get-SubstDrive {
    foreach ($c in 90..65) {
        $letter = [string][char]$c
        $rootPath = Join-Path ($letter + ':') '\'
        if (-not (Test-Path $rootPath)) { return $letter }
    }
    throw 'No free drive letter A-Z for SUBST (unmap an unused drive or move the project to a path without &).'
}

$drive = Get-SubstDrive
$drivePath = Join-Path ($drive + ':') '\'
if (Test-Path $drivePath) { subst "${drive}:" /d 2>$null }

subst "${drive}:" $root
if ($LASTEXITCODE -ne 0) { throw "SUBST failed. Try running PowerShell as Administrator once, or move the project to a folder path without '&'." }

try {
    Set-Location $drivePath
    $npm = Join-Path ${env:ProgramFiles} 'nodejs\npm.cmd'
    if (-not (Test-Path $npm)) { $npm = 'npm' }
    & $npm @NpmArgs
    exit $LASTEXITCODE
}
finally {
    Set-Location $root
    subst "${drive}:" /d 2>$null
}
