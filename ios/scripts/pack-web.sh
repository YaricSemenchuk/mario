#!/bin/bash
# Xcode's build phase: packs the game into the app that is being built. Xcode starts scripts with a bare PATH, so node is
# looked for where Homebrew, its installer, nvm, fnm and Volta put it.
set -euo pipefail
cd "$(dirname "$0")/.."

newest_nvm=$(ls -d "$HOME"/.nvm/versions/node/*/bin 2>/dev/null | sort -V | tail -1 || true)
export PATH="$PATH:/opt/homebrew/bin:/usr/local/bin:$HOME/.volta/bin:$HOME/.local/share/fnm/aliases/default/bin:$newest_nvm"
if ! command -v node >/dev/null; then
  echo "error: Node.js not found. Install it from https://nodejs.org: it packs the game into the app."
  exit 1
fi
[ -d node_modules ] || npm ci --no-audit --no-fund

node build-web.mjs "$TARGET_BUILD_DIR/$UNLOCALIZED_RESOURCES_FOLDER_PATH/Web"
