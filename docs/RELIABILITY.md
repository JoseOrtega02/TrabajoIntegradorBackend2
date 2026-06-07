# Reliability

Reliability and operational guidelines.

## Verification

- `make verify` is the pre-merge gate (harness health now; build + tests after scaffold).
- Agents run `make verify` before claiming work complete.

## Logging

- Use structured logging in the API (`ILogger<T>`).
- Log errors with context; avoid logging PII or secrets.

## Database Migrations

- All schema changes via EF Core migrations in `backend/src/Data/Migrations/`.
- Never hand-edit production DB; use `dotnet ef database update`.

## Error Handling

- API returns consistent error shape (ProblemDetails or project convention).
- Frontend displays user-friendly messages; retries only for idempotent GET requests.

## CI/CD (future)

When GitHub Actions is added:

```yaml
# Planned .github/workflows/verify.yml
# - checkout
# - setup .NET 10
# - setup Node
# - make verify
```

Document CI changes in an ADR or exec-plan when implemented.

## Local Development

- `make dev` starts API + frontend (once scaffolded).
- SQLite DB is ephemeral-friendly for dev; document seed data strategy in specs.
