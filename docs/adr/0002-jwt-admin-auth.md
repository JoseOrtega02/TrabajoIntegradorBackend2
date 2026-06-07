# ADR 0002: JWT Admin Authentication

## Status

Accepted

## Context

The ecommerce storefront is public, but product mutations and image uploads must be restricted to administrators. Full ASP.NET Identity is out of scope for the facultad integrador.

## Decision

Use **JWT Bearer tokens** with a **single seeded admin** configured in `appsettings`:

- `POST /api/auth/login` validates username/password (plain comparison in Development; BCrypt-ready pattern via config)
- Token includes `Admin` role claim
- Mutating product endpoints require `[Authorize(Roles = "Admin")]`
- Frontend stores token in `sessionStorage` and sends `Authorization: Bearer` header

## Consequences

- No customer accounts or refresh tokens
- JWT secret must not be committed for production; use user secrets or env vars
- Cart/checkout remain client-side only (no auth required)

## Alternatives considered

- **ASP.NET Identity:** too heavy for one admin user
- **Cookie auth:** requires CORS credentials tuning; JWT simpler for SPA
