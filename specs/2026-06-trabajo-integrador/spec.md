# Spec: Trabajo Integrador — ABM Productos

## Problem

The facultad assignment requires a layered .NET Web API with full HTTP CRUD (ABM), a data layer, business logic, routing, and a React frontend that consumes the API.

## Users

- Student presenting the integrador project
- Evaluators verifying REST verbs, layered architecture, and UI interaction

## Scope

- Domain entity: **Producto** (`Id`, `Nombre`, `Precio`)
- Backend: Api → Business → Data with SQLite via EF Core
- Frontend: React + Vite SPA for list/create/update/delete
- Harness workflow: spec before code, `make verify` as quality gate

## Out of scope

- Authentication / authorization
- Pagination, filtering, advanced validation
- Production deployment

## Acceptance criteria

1. **GET** `/api/productos` returns all products as JSON
2. **GET** `/api/productos/{id}` returns one product or 404
3. **POST** `/api/productos` creates a product and returns 201
4. **PUT** `/api/productos/{id}` updates a product or returns 404
5. **DELETE** `/api/productos/{id}` removes a product or returns 404
6. Data layer: EF Core entity, DbContext, repository with persistence
7. Business layer: service with ABM methods and validation (nombre required, precio > 0)
8. Api layer: thin controllers, DTOs (no EF entities exposed), CORS for Vite, Swagger in Development
9. Frontend: table listing, form for create/edit, delete with confirmation, loading/error states
10. `make verify` passes (harness + backend build + frontend build)

## References

- Consigna: API REST .NET Core, capas, ABM, frontend
- [Microsoft First Web API tutorial](https://learn.microsoft.com/en-us/aspnet/core/tutorials/first-web-api)
- @ARCHITECTURE.md, @docs/architecture.md
