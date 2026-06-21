#!/usr/bin/env bash
# Sets up and runs the local dev server for Disability in Dermatology.
# Usage: ./start.sh   (from the project root)

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT_DIR"

REQUIRED_NODE="22.12.0"
DEV_URL="http://localhost:4321"

echo ""
echo "  Disability in Dermatology — Local Setup"
echo "  ========================================"
echo ""

# --- Node.js ---
if ! command -v node >/dev/null 2>&1; then
  echo "  ERROR: Node.js is not installed."
  echo ""
  echo "  Install Node.js ${REQUIRED_NODE} or newer:"
  echo "    • https://nodejs.org/  (download the LTS installer)"
  echo "    • macOS (Homebrew):   brew install node@22"
  echo "    • macOS/Linux (nvm):  nvm install 22 && nvm use 22"
  echo ""
  exit 1
fi

node -e "
const required = '${REQUIRED_NODE}'.split('.').map(Number);
const current = process.versions.node.split('.').map(Number);
const ok =
  current[0] > required[0] ||
  (current[0] === required[0] && current[1] > required[1]) ||
  (current[0] === required[0] && current[1] === required[1] && current[2] >= required[2]);
if (!ok) {
  console.error('  ERROR: Node.js ${REQUIRED_NODE}+ is required (found v' + process.versions.node + ').');
  console.error('  Upgrade at https://nodejs.org/');
  process.exit(1);
}
"

# --- npm ---
if ! command -v npm >/dev/null 2>&1; then
  echo "  ERROR: npm is not installed (it usually ships with Node.js)."
  echo "  Reinstall Node.js from https://nodejs.org/"
  exit 1
fi

echo "  Node.js $(node -v) — OK"
echo "  npm $(npm -v) — OK"
echo ""

# --- Dependencies ---
echo "  Installing project dependencies..."
echo "  (This may take a minute on first run.)"
echo ""
npm install

echo ""
echo "  Dependencies installed."
echo ""
echo "  Starting dev server at ${DEV_URL}"
echo "  Press Ctrl+C to stop."
echo ""

npm run dev
