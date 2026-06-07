#!/usr/bin/env bash
# Harness and project verification gate. Run via: make verify

set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

RED='\033[0;31m'
GREEN='\033[0;32m'
NC='\033[0m'

errors=0

fail() {
  echo -e "${RED}FAIL:${NC} $1" >&2
  errors=$((errors + 1))
}

pass() {
  echo -e "${GREEN}OK:${NC} $1"
}

require_file() {
  if [[ ! -f "$1" ]]; then
    fail "Missing required file: $1"
  else
    pass "Found $1"
  fi
}

echo "=== Harness verification ==="

# Required root files
require_file "AGENTS.md"
require_file "ARCHITECTURE.md"
require_file "CLAUDE.md"
require_file "README.md"
require_file "Makefile"
require_file ".gitignore"

# Required docs
require_file "docs/architecture.md"
require_file "docs/style.md"
require_file "docs/testing.md"
require_file "docs/DESIGN.md"
require_file "docs/design-docs/core-beliefs.md"
require_file "docs/generated/db-schema.md"
require_file "docs/exec-plans/tech-debt-tracker.md"

# Scripts executable
for script in scripts/verify.sh scripts/dev.sh scripts/fmt-file.sh; do
  if [[ ! -x "$script" ]]; then
    fail "Script not executable: $script"
  else
    pass "Executable $script"
  fi
done

# AGENTS.md line count
agents_lines=$(wc -l < AGENTS.md | tr -d ' ')
if [[ "$agents_lines" -gt 200 ]]; then
  fail "AGENTS.md has $agents_lines lines (max 200)"
else
  pass "AGENTS.md line count: $agents_lines (max 200)"
fi

# Basic secret pattern scan (committed text files only, exclude .git)
if git rev-parse --git-dir >/dev/null 2>&1; then
  tracked=$(git ls-files 2>/dev/null || true)
else
  tracked=$(find . -type f ! -path './.git/*' ! -name '*.db' 2>/dev/null | sed 's|^\./||')
fi

secret_patterns='(api[_-]?key\s*=|password\s*=\s*["\047][^"\047]+|sk-[a-zA-Z0-9]{20,})'
while IFS= read -r file; do
  [[ -z "$file" ]] && continue
  [[ ! -f "$file" ]] && continue
  if grep -qEi "$secret_patterns" "$file" 2>/dev/null; then
    fail "Possible secret in $file — review before commit"
  fi
done <<< "$tracked"

pass "No obvious secret patterns in tracked files"

# Cursor rules
require_file ".cursor/rules/project-context.mdc"
require_file ".cursor/rules/harness-guardrails.mdc"

echo "=== App verification (when scaffolded) ==="

if [[ -d backend/src ]]; then
  if dotnet build backend/; then
    pass "dotnet build backend/"
  else
    fail "dotnet build backend/"
  fi
else
  echo "SKIP: backend/ not scaffolded yet"
fi

if [[ -f frontend/package.json ]]; then
  if (cd frontend && npm run build); then
    pass "frontend npm run build"
  else
    fail "frontend npm run build"
  fi
else
  echo "SKIP: frontend/ not scaffolded yet"
fi

echo "=== Summary ==="
if [[ "$errors" -gt 0 ]]; then
  echo -e "${RED}$errors verification error(s)${NC}" >&2
  exit 1
fi

echo -e "${GREEN}All checks passed${NC}"
exit 0
