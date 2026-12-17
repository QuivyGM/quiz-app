# QuizApp uninstaller: undoes what install.ps1 set up. Removes the desktop
# shortcut, the installed dependencies (node_modules) and any production
# build. Project files and quizzes (including src\data\private) are kept,
# and Node.js itself is left installed.
param(
  [switch]$Yes
)

$ErrorActionPreference = 'Stop'
$Root = Split-Path -Parent $PSScriptRoot
Set-Location $Root

$Port = 3000

function Write-Step($msg) { Write-Host "`n==> $msg" -ForegroundColor Cyan }
function Write-Ok($msg)   { Write-Host "    $msg" -ForegroundColor Green }
function Write-Warn2($msg){ Write-Host "    $msg" -ForegroundColor Yellow }

Write-Host '=== QuizApp uninstall ===' -ForegroundColor White
Write-Host 'This removes the desktop shortcut, node_modules and the build folder.'
Write-Host 'Your project files and quizzes are kept. Node.js stays installed.'

if (-not $Yes) {
  $answer = Read-Host "`n    Continue? [y/N]"
  if ($answer -notmatch '^[Yy]') {
    Write-Host "`nNothing was removed." -ForegroundColor Yellow
    exit 0
  }
}

# The dev server keeps files in node_modules open, so it must be stopped first.
$client = New-Object System.Net.Sockets.TcpClient
$running = $false
try {
  $connect = $client.BeginConnect('127.0.0.1', $Port, $null, $null)
  $running = $connect.AsyncWaitHandle.WaitOne(300) -and $client.Connected
} catch { } finally { $client.Close() }
if ($running) {
  Write-Host "`nQuizApp appears to be running on port $Port." -ForegroundColor Red
  Write-Host 'Close the QuizApp window (or press Ctrl+C in it) and run the uninstaller again.' -ForegroundColor Red
  exit 1
}

$failed = $false

# 1. Desktop shortcut (only if it points at this project's launcher)
Write-Step 'Removing desktop shortcut'
$lnkPath = Join-Path ([Environment]::GetFolderPath('Desktop')) 'QuizApp.lnk'
if (Test-Path $lnkPath) {
  $shell = New-Object -ComObject WScript.Shell
  $target = $shell.CreateShortcut($lnkPath).TargetPath
  if ($target -eq (Join-Path $Root 'Launch QuizApp.exe')) {
    Remove-Item $lnkPath -Force
    Write-Ok 'Shortcut removed.'
  } else {
    Write-Warn2 "Kept QuizApp.lnk: it points somewhere else ($target)."
  }
} else {
  Write-Ok 'No shortcut found.'
}

# 2. Dependencies and build output
foreach ($dir in 'node_modules', 'build') {
  Write-Step "Removing $dir"
  $path = Join-Path $Root $dir
  if (Test-Path $path) {
    try {
      Remove-Item $path -Recurse -Force
      Write-Ok "$dir removed."
    } catch {
      Write-Host "    Could not fully remove ${dir}: $($_.Exception.Message)" -ForegroundColor Red
      $failed = $true
    }
  } else {
    Write-Ok "No $dir folder found."
  }
}

if ($failed) {
  Write-Host "`nUninstall finished with errors. Close any program using the project folder and try again." -ForegroundColor Red
  exit 1
}

Write-Host "`nUninstall complete. Run 'Install QuizApp.exe' to set it up again." -ForegroundColor Green
exit 0
