# Trabajo Integrador — Agent Instructions

> README for agents. Read by Codex, OpenCode, Cursor, Copilot, and (via `@AGENTS.md`) Claude Code.

## Stack

- **Backend**: ASP.NET Core Web API, .NET 10 (`net10.0`)
- **Frontend**: React + TypeScript, Vite
- **Database**: SQLite via Entity Framework Core
- **Architecture**: Layered — Api → Business → Data (see @ARCHITECTURE.md)
- **Prerequisites**: .NET SDK 10, Node.js 20+, global `dotnet-ef` tool

## Commands (prefer these over guessing)

| Command | Purpose |
|---------|---------|
| `make verify` | Harness health + build/test gates (run before claiming done) |
| `make dev` | Start API + frontend dev servers |
| `make test` | Run backend and frontend tests |
| `make lint` | Static checks and formatting |
| `make build` | Compile backend and frontend |

## Where things live

- **HTTP boundary**: ASP.NET Core controllers/minimal APIs — see @docs/architecture.md
- **Business logic**: Services and interfaces — never access HTTP or DbContext directly from controllers beyond service calls
- **Persistence**: EF Core entities, DbContext, repositories, migrations — see @docs/references/efcore-sqlite-llms.txt
- **Frontend**: React pages/components calling API via fetch — see @docs/FRONTEND.md
- **Generated artifacts**: `docs/generated/` — regenerate, do not hand-edit
- **Feature specs**: `specs/<YYYY-MM>-<slug>/` — create before implementing features

## Workflow

1. Read this file, then load only the docs relevant to your task (progressive disclosure).
2. For new features: create `specs/<YYYY-MM>-<slug>/spec.md` before writing code.
3. Write `plan.md` and `tasks.md` in the same folder; use `scratch.md` for working notes (gitignored).
4. For architectural decisions: add an ADR in `docs/adr/`.
5. Run `make verify` before marking work complete.

## Conventions

- Style: @docs/style.md
- Testing: @docs/testing.md
- Design principles: @docs/DESIGN.md
- Security: @docs/SECURITY.md

## Do

- Run `make verify` before claiming done.
- Follow layered dependency rules (Api → Business → Data only).
- Store SQLite DB path via API `ContentRootPath`, not CWD-relative paths.
- Keep changes focused; match existing patterns once app code exists.
- Update `docs/generated/db-schema.md` when EF model changes.

## Don't

- Don't add dependencies without documenting rationale (ADR or spec note).
- Don't edit files under `docs/generated/` by hand.
- Don't commit secrets, `.env` files, or API keys.
- Don't run destructive git operations (`push --force`, `reset --hard origin`).
- Don't access the database directly from the frontend.
- Don't skip specs for non-trivial features.

## Read next (on demand)

| Topic | File |
|-------|------|
| High-level architecture | @ARCHITECTURE.md |
| Layer rules and boundaries | @docs/architecture.md |
| Core beliefs | @docs/design-docs/core-beliefs.md |
| Product specs index | @docs/product-specs/index.md |
| JWT admin auth ADR | @docs/adr/0002-jwt-admin-auth.md |
| Ecommerce spec | @specs/2026-06-ecommerce-brutalist/spec.md |
| Execution plans | @docs/PLANS.md |
| Tech debt tracker | @docs/exec-plans/tech-debt-tracker.md |
| Quality grading | @docs/QUALITY_SCORE.md |
| .NET reference | @docs/references/dotnet-aspnetcore-llms.txt |
| EF Core + SQLite reference | @docs/references/efcore-sqlite-llms.txt |
| React + Vite reference | @docs/references/react-vite-llms.txt |
