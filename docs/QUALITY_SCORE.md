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
| Producto ABM | B | JWT-protected admin CRUD + image upload |
| Brutalist storefront | B | Bento grid catalog, detail, cart, checkout summary |
| Admin auth | B | Seeded JWT admin; no refresh tokens |

## Architectural Layers

| Layer | Grade | Notes |
|-------|-------|-------|
| Harness | B | Scaffold complete |
| Api | B | Productos + Auth controllers, Swagger, CORS, static files, JWT |
| Business | B | ProductoServicio + AuthServicio |
| Data | B | EF Core + SQLite + migrations + seed |
| Frontend | B | React Router, brutalist UI, cart, admin |
| Tests | D | Not scaffolded |
| CI | D | Not configured |

## Gaps to Close

1. Add unit tests for Business layer
2. Add API integration tests (auth + upload)
3. Add frontend component tests
4. Configure GitHub Actions verify workflow

Update this file when closing gaps or after doc-gardening reviews.
