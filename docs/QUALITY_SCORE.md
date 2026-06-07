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

## Domains (product — TBD)

| Domain | Grade | Notes |
|--------|-------|-------|
| _Awaiting requirements_ | N/A | — |

## Architectural Layers

| Layer | Grade | Notes |
|-------|-------|-------|
| Harness | B | Scaffold complete; app pending |
| Api | D | Not scaffolded |
| Business | D | Not scaffolded |
| Data | D | Not scaffolded |
| Frontend | D | Not scaffolded |
| Tests | D | Not scaffolded |
| CI | D | Not configured |

## Gaps to Close (post-scaffold)

1. Scaffold backend + frontend per ARCHITECTURE.md
2. Add unit tests for Business layer
3. Add API integration tests
4. Add frontend component tests
5. Configure GitHub Actions verify workflow

Update this file when closing gaps or after doc-gardening reviews.
