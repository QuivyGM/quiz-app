# Rebuilds "Install QuizApp.exe", "Uninstall QuizApp.exe" and "Launch QuizApp.exe"
# in the project root
# using the C# compiler that ships with Windows (.NET Framework 4).
$ErrorActionPreference = 'Stop'
$Root = Split-Path -Parent $PSScriptRoot
$src  = Join-Path $PSScriptRoot 'exe\Wrapper.cs'
$icon = Join-Path $Root 'public\favicon.ico'

$csc = Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
if (-not (Test-Path $csc)) { $csc = Join-Path $env:WINDIR 'Microsoft.NET\Framework\v4.0.30319\csc.exe' }
if (-not (Test-Path $csc)) { throw 'csc.exe (.NET Framework 4) not found.' }

$common = @('/nologo', '/target:exe', '/optimize+')
if (Test-Path $icon) { $common += "/win32icon:$icon" }

& $csc @common '/define:INSTALL' "/out:$(Join-Path $Root 'Install QuizApp.exe')" $src
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
& $csc @common '/define:UNINSTALL' "/out:$(Join-Path $Root 'Uninstall QuizApp.exe')" $src
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
& $csc @common "/out:$(Join-Path $Root 'Launch QuizApp.exe')" $src
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host 'Built: Install QuizApp.exe, Uninstall QuizApp.exe, Launch QuizApp.exe' -ForegroundColor Green
