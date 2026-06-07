# Design Principles

Engineering principles for Trabajo Integrador. Agents should follow these when making design decisions.

## Layered Architecture

- Respect Api → Business → Data dependency direction.
- Controllers are thin: validate input, call service, return result.
- Business services contain rules and orchestration; no HTTP concerns.
- Data layer owns persistence; expose repositories or query abstractions to Business.

## Simplicity

- Prefer boring, well-documented technology (.NET, EF Core, React, SQLite).
- Avoid premature abstraction; extract when a pattern repeats three times.
- Minimize scope per change; one feature or fix per PR when possible.

## Agent-First Repository

- Knowledge lives in the repo (markdown, specs, generated schema), not in chat or external docs.
- Progressive disclosure: read AGENTS.md first, then only relevant docs.
- Mechanical verification over manual checklist (`make verify`).

## Faculty Alignment

- Target .NET 10 (`net10.0`), consistent with facultad practicos.
- SQLite for local development; EF Core migrations for schema changes.
- Spanish UI copy is acceptable; code and agent docs remain English.

## Spec-Driven Features

Non-trivial features require a spec in `specs/` before implementation. See @docs/PLANS.md.
