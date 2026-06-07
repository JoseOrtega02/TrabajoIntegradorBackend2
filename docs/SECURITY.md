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

## Authentication (when added)

- Document auth approach in an ADR before implementation.
- Prefer established patterns (JWT, cookies) over custom schemes.
- See product spec for auth requirements when provided.

## Agent Guardrails

- Do not disable security middleware to "make tests pass."
- Do not commit `CLAUDE.local.md` or other local override files with secrets.
