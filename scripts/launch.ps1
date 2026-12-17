# QuizApp launcher: installs dependencies on first run, then starts the
# dev server and opens the app in the default browser.
$ErrorActionPreference = 'Stop'
$Root = Split-Path -Parent $PSScriptRoot
Set-Location $Root

$Port = 3000
$Url  = "http://localhost:$Port/quiz-app/"

# Already running? Just open the browser.
$client = New-Object System.Net.Sockets.TcpClient
try {
  $connect = $client.BeginConnect('127.0.0.1', $Port, $null, $null)
  if ($connect.AsyncWaitHandle.WaitOne(300) -and $client.Connected) {
    Write-Host "QuizApp already appears to be running on port $Port. Opening $Url"
    Start-Process $Url
    exit 0
  }
} catch { } finally { $client.Close() }

# First run (or broken install): run the installer.
$reactScripts = Join-Path $Root 'node_modules\.bin\react-scripts.cmd'
if (-not (Get-Command node -ErrorAction SilentlyContinue) -or -not (Test-Path $reactScripts)) {
  Write-Host 'Dependencies are missing - running setup first...' -ForegroundColor Yellow
  & (Join-Path $PSScriptRoot 'install.ps1') -NoShortcutPrompt
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
}

Write-Host "Starting QuizApp at $Url" -ForegroundColor Cyan
Write-Host 'Your browser will open when it is ready. Close this window (or press Ctrl+C) to stop the app.' -ForegroundColor Cyan
& npm.cmd start
exit $LASTEXITCODE
