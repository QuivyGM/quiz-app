# QuizApp installer: checks for Node.js (offers to install it via winget),
# installs npm dependencies, and optionally creates a desktop shortcut.
param(
  [switch]$NoShortcutPrompt
)

$ErrorActionPreference = 'Stop'
$Root = Split-Path -Parent $PSScriptRoot
Set-Location $Root

$MinNodeMajor = 16

function Write-Step($msg) { Write-Host "`n==> $msg" -ForegroundColor Cyan }
function Write-Ok($msg)   { Write-Host "    $msg" -ForegroundColor Green }
function Write-Warn2($msg){ Write-Host "    $msg" -ForegroundColor Yellow }

function Update-PathFromRegistry {
  $machine = [Environment]::GetEnvironmentVariable('Path', 'Machine')
  $user    = [Environment]::GetEnvironmentVariable('Path', 'User')
  $env:Path = "$machine;$user"
}

function Get-NodeMajor {
  $node = Get-Command node -ErrorAction SilentlyContinue
  if (-not $node) { return $null }
  $v = (& node -v) -replace '^v', ''
  return [int]($v.Split('.')[0])
}

Write-Host '=== QuizApp setup ===' -ForegroundColor White

# 1. Node.js
Write-Step 'Checking Node.js'
$major = Get-NodeMajor
if ($null -eq $major -or $major -lt $MinNodeMajor) {
  if ($null -eq $major) { Write-Warn2 'Node.js was not found.' }
  else { Write-Warn2 "Node.js v$major is too old (need v$MinNodeMajor or newer)." }

  if (Get-Command winget -ErrorAction SilentlyContinue) {
    $answer = Read-Host '    Install Node.js LTS now with winget? [Y/n]'
    if ($answer -eq '' -or $answer -match '^[Yy]') {
      winget install -e --id OpenJS.NodeJS.LTS --accept-source-agreements --accept-package-agreements
      Update-PathFromRegistry
      $major = Get-NodeMajor
    }
  }

  if ($null -eq $major -or $major -lt $MinNodeMajor) {
    Write-Host "`nPlease install Node.js (LTS) from https://nodejs.org and run this installer again." -ForegroundColor Red
    exit 1
  }
}
Write-Ok "Node.js $(node -v), npm $(npm.cmd -v)"

# 2. Dependencies
Write-Step 'Installing dependencies (this can take a few minutes)'
if (Test-Path (Join-Path $Root 'package-lock.json')) {
  & npm.cmd ci --no-fund --no-audit
} else {
  & npm.cmd install --no-fund --no-audit
}
if ($LASTEXITCODE -ne 0) {
  Write-Host "`nnpm failed with exit code $LASTEXITCODE." -ForegroundColor Red
  exit $LASTEXITCODE
}
Write-Ok 'Dependencies installed.'

# 3. Desktop shortcut
if (-not $NoShortcutPrompt) {
  $launcherExe = Join-Path $Root 'Launch QuizApp.exe'
  if (Test-Path $launcherExe) {
    $answer = Read-Host "`n    Create a desktop shortcut to launch QuizApp? [Y/n]"
    if ($answer -eq '' -or $answer -match '^[Yy]') {
      $desktop = [Environment]::GetFolderPath('Desktop')
      $shell = New-Object -ComObject WScript.Shell
      $lnk = $shell.CreateShortcut((Join-Path $desktop 'QuizApp.lnk'))
      $lnk.TargetPath = $launcherExe
      $lnk.WorkingDirectory = $Root
      $icon = Join-Path $Root 'public\favicon.ico'
      if (Test-Path $icon) { $lnk.IconLocation = $icon }
      $lnk.Save()
      Write-Ok 'Shortcut "QuizApp" created on the desktop.'
    }
  }
}

Write-Host "`nSetup complete. Run 'Launch QuizApp.exe' to start the app." -ForegroundColor Green
exit 0
