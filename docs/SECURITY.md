# Security

Security guidelines for Trabajo Integrador.

## Secrets

- Never commit `.env`, API keys, connection strings with credentials, or tokens.
- Use `appsettings.Development.json` (gitignored if sensitive) or user secrets for local dev.
- Frontend env vars prefixed with `VITE_` are exposed to the browser — never put secrets there.

## API

- Validate all input at the API boundary (model validation, FluentValidation, or data annotations).
- Return generic error messages to clients; log details server-side.
- Enable HTTPS in production; configure CORS explicitly (no `AllowAnyOrigin` in production).

## Database

- Use parameterized queries via EF Core (default); no raw SQL string concatenation with user input.
- SQLite file permissions: restrict on shared machines.

## Authentication

**Implemented:** JWT Bearer with seeded admin stored in SQLite (BCrypt-hashed password).

- ADR: @docs/adr/0002-jwt-admin-auth.md
- Spec: @specs/2026-06-admin-db-auth/spec.md
- Admin user persisted in `Usuarios` table; password stored as BCrypt hash (never plain text).
- `Admin:Password` in config is **bootstrap-only** — used once to seed the initial admin on first startup.
- Public GET on products; POST/PUT/DELETE and image upload require `Admin` role.
- JWT stored in frontend `sessionStorage` — acceptable for dev/demo; use httpOnly cookies or short-lived tokens in production.
- Rotate `Jwt:Key` and bootstrap admin password via user secrets / env vars before any public deployment.
- Validate uploaded file type and size on the server (jpg/png/webp, 5MB limit).

## Agent Guardrails

- Do not disable security middleware to "make tests pass."
- Do not commit `CLAUDE.local.md` or other local override files with secrets.
