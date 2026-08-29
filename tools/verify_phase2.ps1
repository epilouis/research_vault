$ErrorActionPreference = 'Stop'

$projectRoot = Split-Path -Parent $PSScriptRoot
$php = if ($env:RV_PHP_EXE) { $env:RV_PHP_EXE } else { 'C:\xampp\php\php.exe' }
if (-not (Test-Path $php)) {
    throw "PHP was not found at $php. Set RV_PHP_EXE to your php.exe path and run again."
}

$files = Get-ChildItem -Path $projectRoot -Filter *.php -File -Recurse | Where-Object {
    $_.FullName -notmatch '[\\/]includes[\\/]PHPMailer[\\/]' -and
    $_.Name -ne 'private_config.php'
}

$failed = @()
foreach ($file in $files) {
    $output = & $php -l $file.FullName 2>&1
    if ($LASTEXITCODE -ne 0) {
        $failed += $file.FullName
        Write-Host $output -ForegroundColor Red
    }
}

Write-Host "First-party PHP files: $($files.Count)"
Write-Host "Passed: $($files.Count - $failed.Count)"
Write-Host "Failed: $($failed.Count)"
if ($failed.Count -gt 0) { exit 1 }

Write-Host 'Phase 2 PHP lint passed.' -ForegroundColor Green
