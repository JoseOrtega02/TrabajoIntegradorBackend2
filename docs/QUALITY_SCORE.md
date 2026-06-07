# Quality Score

Track quality and completeness by domain and architectural layer. Update as the app grows.

## Grading Scale

| Grade | Meaning |
|-------|---------|
| A | Production-ready; tested; documented |
| B | Functional; minor gaps |
| C | Partial; known issues |
| D | Stub or missing |
| N/A | Not applicable yet |

## Domains (product)

| Domain | Grade | Notes |
|--------|-------|-------|
| Producto ABM | B | Full CRUD via API + React UI; no automated tests yet |

## Architectural Layers

| Layer | Grade | Notes |
|-------|-------|-------|
| Harness | B | Scaffold complete |
| Api | B | ProductosController, Swagger, CORS, DI |
| Business | B | ProductoServicio with validation |
| Data | B | EF Core + SQLite + Initial migration |
| Frontend | B | ProductosPage CRUD UI |
| Tests | D | Not scaffolded |
| CI | D | Not configured |

## Gaps to Close

1. Add unit tests for Business layer
2. Add API integration tests
3. Add frontend component tests
4. Configure GitHub Actions verify workflow

Update this file when closing gaps or after doc-gardening reviews.
