#!/usr/bin/env bash
# Start development servers. Extends automatically when app is scaffolded.

set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

if [[ ! -d backend/src ]] && [[ ! -f frontend/package.json ]]; then
  echo "App not scaffolded yet — see ARCHITECTURE.md"
  echo "Harness is ready; share requirements to begin implementation."
  exit 0
fi

cleanup() {
  trap - EXIT INT TERM
  [[ -n "${API_PID:-}" ]] && kill "$API_PID" 2>/dev/null || true
  [[ -n "${FE_PID:-}" ]] && kill "$FE_PID" 2>/dev/null || true
}
trap cleanup EXIT INT TERM

if [[ -d backend/src ]]; then
  echo "Starting API..."
  dotnet run --project backend/src/Api/ &
  API_PID=$!
fi

if [[ -f frontend/package.json ]]; then
  echo "Starting frontend..."
  (cd frontend && npm run dev) &
  FE_PID=$!
fi

echo "Dev servers running. Ctrl+C to stop."
wait
