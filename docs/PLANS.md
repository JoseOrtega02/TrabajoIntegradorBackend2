# Execution Plans

How to use `docs/exec-plans/` and `specs/` for planned work.

## Two Related Systems

| Location | Purpose |
|----------|---------|
| `specs/<YYYY-MM>-<slug>/` | Per-feature spec, plan, tasks (active development) |
| `docs/exec-plans/active/` | Cross-cutting or multi-sprint execution plans |
| `docs/exec-plans/completed/` | Archived completed plans |
| `docs/exec-plans/tech-debt-tracker.md` | Known debt and cleanup items |

## Spec Folder Workflow

For each feature:

1. **`spec.md`** — WHAT and WHY; acceptance criteria; no implementation detail.
2. **`plan.md`** — HOW; numbered phases with testable outcomes.
3. **`tasks.md`** — Checkbox list the agent ticks off.
4. **`scratch.md`** — Working notes during implementation (gitignored).

## Moving to Completed

When a feature ships:

- Move or copy the exec summary to `docs/exec-plans/completed/<slug>.md`.
- Update `docs/QUALITY_SCORE.md` if domain coverage changed.
- Regenerate `docs/generated/db-schema.md` if schema changed.

## Active Plans

Place multi-feature roadmaps in `docs/exec-plans/active/`. Link from spec index when relevant.

No active exec plans yet — awaiting product requirements.
