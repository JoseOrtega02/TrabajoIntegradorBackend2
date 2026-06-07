# Architecture — Layer Rules

Detailed architecture for Trabajo Integrador. Summary: @ARCHITECTURE.md

## Projects

| Project | Path | Responsibility |
|---------|------|----------------|
| Api | `backend/src/Api/` | HTTP, JWT auth, CORS, Swagger, static files (`wwwroot/uploads/`) |
| Business | `backend/src/Business/` | Domain services, validation, JWT issuance (`AuthServicio`) |
| Data | `backend/src/Data/` | Entities, DbContext, repositories, migrations, seed |

Solution file: `backend/TrabajoIntegrador.slnx` (or `.sln`).

## Dependency Graph

```
Api ──► Business ──► Data
                      │
                   SQLite
frontend ──HTTP──► Api
```

### Allowed References

- `Api.csproj` → `Business.csproj`
- `Business.csproj` → `Data.csproj`
- `Data.csproj` → EF Core, SQLite provider only

### Forbidden

- Business → Api
- Data → Business or Api
- Api → Data (skip Business layer)
- Shared circular references between projects

## Api Layer

- Register services in `Program.cs`.
- Controllers return DTOs; avoid exposing EF entities directly.
- Use `[ApiController]` and attribute routing (`/api/[controller]`).
- `[AllowAnonymous]` on public GET; `[Authorize(Roles = "Admin")]` on mutations.
- `UseStaticFiles()` serves uploaded images from `wwwroot/uploads/productos/`.
- Image upload: `POST /api/productos/{id}/imagen` with `IFormFile` (jpg/png/webp, max 5MB).

## Business Layer

- Interface + implementation per domain area (e.g., `IProductoServicio` / `ProductoServicio`).
- Services depend on repository interfaces defined in Business or Data.
- Throw domain-appropriate exceptions; Api layer maps to HTTP status codes.

## Data Layer

- `DbContext` in Data project; connection string from configuration.
- Repositories implement interfaces consumed by Business.
- Migrations live in `Data/Migrations/`.

### SQLite Path

```csharp
var dbPath = Path.Combine(builder.Environment.ContentRootPath, "app.db");
options.UseSqlite($"Data Source={dbPath}");
```

Startup project for EF commands: Api project.

### EF Commands (after scaffold)

```bash
export PATH="$PATH:$HOME/.dotnet/tools"
dotnet ef migrations add <Name> \
  --project backend/src/Data/Data.csproj \
  --startup-project backend/src/Api/Api.csproj \
  --output-dir Migrations

dotnet ef database update \
  --project backend/src/Data/Data.csproj \
  --startup-project backend/src/Api/Api.csproj
```

## Frontend Layer

- SPA in `frontend/`; calls API via `VITE_API_URL`.
- React Router for storefront, cart, checkout, and protected admin routes.
- TypeScript types mirror API DTOs in `src/types/`.
- See @docs/FRONTEND.md for route map and brutalist UI conventions.

## Cross-Cutting Concerns

| Concern | Where |
|---------|-------|
| Logging | Api (middleware + ILogger injection) |
| CORS | Api `Program.cs` |
| Validation | Api (input) + Business (rules) |
| Auth | JWT Bearer — @docs/adr/0002-jwt-admin-auth.md |
| Static uploads | Api `wwwroot/uploads/productos/` |

## Enforcement (future)

Code exists; optional improvements:

- ArchUnitNET or custom tests verifying project references
- `make verify` includes `dotnet build` and reference checks
