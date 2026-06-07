#!/usr/bin/env bash
# Format a single file when invoked from editor/agent hooks.
# Usage: scripts/fmt-file.sh <path>

set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
file="${1:-}"
if [[ -z "$file" || ! -f "$file" ]]; then
  exit 0
fi

case "$file" in
  *.cs)
    if command -v dotnet >/dev/null 2>&1 && [[ -d backend/src ]]; then
      dotnet format backend/ --include "$file" 2>/dev/null || true
    fi
    ;;
  *.ts|*.tsx|*.js|*.jsx)
    if [[ -f frontend/package.json ]]; then
      (cd frontend && npx prettier --write "$ROOT/$file" 2>/dev/null) || true
    fi
    ;;
esac

exit 0
