# ADR 0002: JWT Admin Authentication

## Status

Accepted

## Context

The ecommerce storefront is public, but product mutations and image uploads must be restricted to administrators. Full ASP.NET Identity is out of scope for the facultad integrador.

## Decision

Use **JWT Bearer tokens** with a **single seeded admin** stored in SQLite:

- Admin row in `Usuarios` table; password stored as **BCrypt hash** (never plain text)
- `Admin:Username` / `Admin:Password` in `appsettings` bootstrap the initial admin on first startup only
- `POST /api/auth/login` loads user from DB and verifies password with BCrypt
- Token includes `Admin` role claim from stored user
- Mutating product endpoints require `[Authorize(Roles = "Admin")]`
- Frontend stores token in `sessionStorage` and sends `Authorization: Bearer` header

## Consequences

- No customer accounts or refresh tokens
- JWT secret must not be committed for production; use user secrets or env vars
- Cart/checkout remain client-side only (no auth required)

## Alternatives considered

- **ASP.NET Identity:** too heavy for one admin user
- **Cookie auth:** requires CORS credentials tuning; JWT simpler for SPA
