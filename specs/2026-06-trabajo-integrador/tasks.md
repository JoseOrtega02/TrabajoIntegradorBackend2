# Tasks: Trabajo Integrador — ABM Productos

## Phase 1 — Documentation

- [x] Create `spec.md`
- [x] Create `plan.md`
- [x] Create `tasks.md`
- [x] Create `presentation-notes.md`

## Phase 2 — Backend scaffold

- [x] Create solution and three projects (Api, Business, Data)
- [x] Add project references and NuGet packages
- [x] Configure `Program.cs` (Swagger, CORS, SQLite, DI)

## Phase 3 — Data layer

- [x] Add `Producto` entity
- [x] Add `AppDbContext` with configuration
- [x] Add `IProductoRepositorio` and `ProductoRepositorio`
- [x] Add and apply `Initial` migration

## Phase 4 — Business layer

- [x] Add DTOs and domain exceptions
- [x] Add `IProductoServicio` and `ProductoServicio`
- [x] Register services in Api DI

## Phase 5 — Api layer

- [x] Add request/response DTOs
- [x] Add `ProductosController` (GET, POST, PUT, DELETE)
- [x] Map exceptions to HTTP responses

## Phase 6 — Frontend

- [x] Scaffold Vite + React + TypeScript
- [x] Add API client and types
- [x] Build `ProductosPage` with CRUD UI

## Phase 7 — Close

- [x] Update `docs/generated/db-schema.md`
- [x] Update `docs/QUALITY_SCORE.md`
- [x] Update `docs/product-specs/index.md`
- [x] Run `make verify`
