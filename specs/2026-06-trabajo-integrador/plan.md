# Plan: Trabajo Integrador — ABM Productos

## Phase 1 — Documentation

Create spec, plan, tasks, and presentation-notes capturing harness baseline.

**Outcome:** `specs/2026-06-trabajo-integrador/` complete.

## Phase 2 — Backend scaffold

- Create `backend/TrabajoIntegrador.slnx` with Api, Business, Data projects
- Wire project references: Api → Business → Data
- Configure `Program.cs`: controllers, Swagger, CORS, SQLite, DI stubs

**Outcome:** `dotnet build backend/` succeeds.

## Phase 3 — Data layer

- Entity `Producto`, `AppDbContext`, `IProductoRepositorio`, `ProductoRepositorio`
- EF migration `Initial` and database update

**Outcome:** SQLite `app.db` with `Productos` table.

## Phase 4 — Business layer

- `IProductoServicio` / `ProductoServicio` with Listar, Obtener, Crear, Actualizar, Eliminar
- DTOs and domain validation

**Outcome:** Business tests passable manually via service.

## Phase 5 — Api layer

- `ProductosController` with all five endpoints
- Exception mapping to HTTP status codes

**Outcome:** Swagger shows full CRUD at `/api/productos`.

## Phase 6 — Frontend

- Vite + React + TypeScript scaffold
- API client, `ProductosPage` with table, form, delete

**Outcome:** UI performs ABM against running API.

## Phase 7 — Close

- Update `docs/generated/db-schema.md`, `docs/QUALITY_SCORE.md`, `docs/product-specs/index.md`
- Run `make verify`

**Outcome:** All acceptance criteria met.
