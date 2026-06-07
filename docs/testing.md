# Testing Strategy

Testing approach for Trabajo Integrador (planned).

## Pyramid

| Level | Scope | Tool |
|-------|-------|------|
| Unit | Business services, pure logic | xUnit + Moq (or NSubstitute) |
| Integration | API + in-memory or SQLite test DB | WebApplicationFactory |
| Frontend | Components, hooks | Vitest + React Testing Library |

## Backend

### Unit Tests

- Location: `backend/tests/Business.Tests/` (or co-located per project).
- Mock repositories; test business rules in isolation.
- No HTTP, no real database in unit tests.

### Integration Tests

- Location: `backend/tests/Api.Tests/`.
- Use `WebApplicationFactory<Program>` with test SQLite or in-memory provider.
- Test full request/response cycle for critical endpoints.

## Frontend

- Colocate tests as `*.test.tsx` next to components or in `__tests__/`.
- Mock API layer; do not hit real backend in unit tests.
- E2E (optional later): Playwright against `make dev` stack.

## Running Tests

```bash
make test
# Or directly:
dotnet test backend/
cd frontend && npm test
```

## Agent Rules

- Add or update tests when changing behavior.
- Do not delete failing tests to green the build; fix or skip with documented reason.
- Run `make test` before claiming feature complete (once scaffolded).

## Coverage

No hard coverage gate initially. Revisit in exec-plan when core domains exist.
