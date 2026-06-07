# ADR 0001: Record Architecture Decisions

## Status

Accepted (meta)

## Context

We need to record architectural decisions made on this project in a way agents and humans can search and trust.

## Decision

Use Architecture Decision Records (ADRs) in `docs/adr/` following Michael Nygard format:

- Filename: `NNNN-kebab-title.md`
- Sections: Context, Decision, Status, Consequences
- ADRs are append-only; supersede with a new ADR referencing the old one

## Consequences

- Agents check `docs/adr/` before introducing new dependencies or patterns.
- First real ADR should be `0002-layered-architecture.md` when backend is scaffolded.
