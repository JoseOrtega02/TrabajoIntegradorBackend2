# Architecture — Layer Rules

Detailed architecture for Trabajo Integrador. Summary: @ARCHITECTURE.md

## Projects (planned)

| Project | Path | Responsibility |
|---------|------|----------------|
| Api | `backend/src/Api/` | HTTP, DI setup, middleware, CORS, Swagger |
| Business | `backend/src/Business/` | Domain services, validation rules, interfaces |
| Data | `backend/src/Data/` | Entities, DbContext, repositories, migrations |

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

- Register services in `Program.cs` (or extension methods in `DependencyInjection/`).
- Controllers return DTOs or simple models; avoid exposing EF entities directly.
- Use `[ApiController]` and attribute routing (`/api/[controller]`).
- Global exception handler → ProblemDetails.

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

- SPA in `frontend/`; dev server proxies or calls API via `VITE_API_URL`.
- TypeScript types should mirror API contracts; regenerate or sync manually until OpenAPI client is added.

## Cross-Cutting Concerns

| Concern | Where |
|---------|-------|
| Logging | Api (middleware + ILogger injection) |
| CORS | Api `Program.cs` |
| Validation | Api (input) + Business (rules) |
| Auth | Api middleware (when specified) |

## Enforcement (future)

Once code exists, add:

- ArchUnitNET or custom tests verifying project references
- `make verify` includes `dotnet build` and reference checks
