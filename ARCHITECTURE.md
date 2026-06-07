# Architecture Overview

Planned architecture for **Trabajo Integrador**: a .NET 10 Web API backend, React (Vite) frontend, and SQLite database via EF Core.

> Detailed layer rules: @docs/architecture.md

## Planned Repository Layout

```
backend/
  src/
    Api/          # ASP.NET Core Web API — HTTP boundary
    Business/     # Services, domain logic, interfaces
    Data/         # EF Core DbContext, entities, repositories, Migrations/
  tests/          # Unit and integration tests
frontend/         # Vite + React + TypeScript SPA
```

Harness files live at the repository root (`AGENTS.md`, `docs/`, `scripts/`, `specs/`).

## Layer Model

```
┌─────────────────────────────────────────────────────────┐
│  frontend/  (React SPA)                                 │
│  Pages, components, API client                          │
└──────────────────────────┬──────────────────────────────┘
                           │ HTTP/JSON
┌──────────────────────────▼──────────────────────────────┐
│  backend/src/Api/                                       │
│  Controllers, middleware, DI registration, CORS          │
└──────────────────────────┬──────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────┐
│  backend/src/Business/                                  │
│  Services (IXxxServicio / XxxServicio)                  │
└──────────────────────────┬──────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────┐
│  backend/src/Data/                                      │
│  Entities, DbContext, repositories, EF migrations       │
└──────────────────────────┬──────────────────────────────┘
                           │
                    ┌──────▼──────┐
                    │   SQLite    │
                    └─────────────┘
```

## Dependency Rules

| Layer | May depend on |
|-------|---------------|
| `Data` | Nothing upstream |
| `Business` | `Data` only |
| `Api` | `Business` only |
| `frontend` | HTTP to `Api` only |

Violations (e.g., controllers calling DbContext directly, frontend touching SQLite) are architectural bugs.

## Database Convention

SQLite file lives alongside the API project, resolved via `ContentRootPath`:

```csharp
Path.Combine(builder.Environment.ContentRootPath, "app.db")
```

This avoids path bugs when `dotnet run` is invoked from different working directories. Pattern aligned with facultad practico-03.

## API ↔ Frontend

- API serves JSON at `/api/*` (convention; adjust in spec if needed).
- CORS configured for Vite dev server origin during development.
- Frontend uses environment variable for API base URL (e.g., `VITE_API_URL`).

## Current Status

**App scaffolded** — layered backend (`backend/src/Api`, `Business`, `Data`) and React frontend (`frontend/`) implement Producto ABM per `specs/2026-06-trabajo-integrador/`. Run `make dev` for local development and `make verify` before marking work complete.
