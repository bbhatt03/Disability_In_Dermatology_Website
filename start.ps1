# Sets up and runs the local dev server for Disability in Dermatology.
# Usage: .\start.ps1   (from the project root in PowerShell)

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

$RequiredNode = [version]"22.12.0"
$DevUrl = "http://localhost:4321"

Write-Host ""
Write-Host "  Disability in Dermatology — Local Setup"
Write-Host "  ========================================"
Write-Host ""

# --- Node.js ---
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "  ERROR: Node.js is not installed." -ForegroundColor Red
    Write-Host ""
    Write-Host "  Install Node.js 22.12.0 or newer:"
    Write-Host "    • https://nodejs.org/  (download the LTS installer)"
    Write-Host "    • winget install OpenJS.NodeJS.LTS"
    Write-Host ""
    exit 1
}

$NodeVersion = [version]((node -v).TrimStart("v"))
if ($NodeVersion -lt $RequiredNode) {
    Write-Host "  ERROR: Node.js $RequiredNode or newer is required (found v$NodeVersion)." -ForegroundColor Red
    Write-Host "  Upgrade at https://nodejs.org/"
    exit 1
}

# --- npm ---
if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
    Write-Host "  ERROR: npm is not installed (it usually ships with Node.js)." -ForegroundColor Red
    Write-Host "  Reinstall Node.js from https://nodejs.org/"
    exit 1
}

Write-Host "  Node.js $(node -v) — OK"
Write-Host "  npm $(npm -v) — OK"
Write-Host ""

# --- Dependencies ---
Write-Host "  Installing project dependencies..."
Write-Host "  (This may take a minute on first run.)"
Write-Host ""
npm install

Write-Host ""
Write-Host "  Dependencies installed."
Write-Host ""
Write-Host "  Starting dev server at $DevUrl"
Write-Host "  Press Ctrl+C to stop."
Write-Host ""

npm run dev
