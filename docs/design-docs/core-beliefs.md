# Core Beliefs

Agent-first operating principles for this repository.

## 1. Repository Is the System of Record

Knowledge in chat, Slack, or memory does not exist for agents. Versioned files in this repo do. If a decision matters, write it down here.

## 2. Progressive Disclosure

Start with AGENTS.md (~100 lines). Load deeper docs only when the task requires them. Never paste entire doc trees into context.

## 3. Spec Before Code

Non-trivial features start in `specs/<YYYY-MM>-<slug>/`. Implementation follows spec acceptance criteria.

## 4. Mechanical Verification

Prefer `make verify`, linters, and tests over "looks good to me." Humans review intent; machines enforce invariants.

## 5. Layered Boundaries

Respect Api → Business → Data. Shortcuts create debt that agents replicate at scale.

## 6. Boring Technology

.NET, EF Core, SQLite, React, and Vite are intentional choices. Favor stability and agent legibility over novelty.

## 7. Continuous Doc Hygiene

When behavior changes, update specs, generated schema, and quality scores in the same change set.

## 8. Minimal Scope

Smallest correct change wins. Do not refactor unrelated code in the same PR as a feature fix.
