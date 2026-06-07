# Specs Workflow

Feature specifications live here before and during implementation.

## Folder Structure

```
specs/
  YYYY-MM-feature-slug/
    spec.md       # WHAT and WHY — acceptance criteria
    plan.md       # HOW — numbered phases
    tasks.md      # Checkbox task list
    scratch.md    # Agent working notes (gitignored)
```

## Workflow

1. **Spec** — Define problem, users, acceptance criteria. No implementation detail.
2. **Plan** — Break into phases; each phase has verifiable outcomes.
3. **Tasks** — Actionable checklist the agent ticks off.
4. **Implement** — Code following @ARCHITECTURE.md and @docs/architecture.md.
5. **Verify** — `make verify` must pass.
6. **Archive** — Move summary to @docs/exec-plans/completed/ when done.

## Naming

- Folder: `YYYY-MM-kebab-case` (e.g., `2026-06-product-crud`)
- One feature per folder

## Status

| Spec | Path |
|------|------|
| Trabajo Integrador — ABM Productos | @specs/2026-06-trabajo-integrador/ |
| Brutalist Ecommerce + Auth | @specs/2026-06-ecommerce-brutalist/ |

Both shipped. Index: @docs/product-specs/index.md

Human guide (Spanish): @docs/product-specs/README.md
