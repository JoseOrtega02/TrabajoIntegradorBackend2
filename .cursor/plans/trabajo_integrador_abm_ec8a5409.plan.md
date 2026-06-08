---
name: Trabajo Integrador ABM
overview: "Document the harness-only initial state for your presentation, then implement a full Producto ABM (REST API + layered backend + React frontend) following the harness engineering workflow: spec → plan → tasks → implement → `make verify`."
todos:
  - id: spec-docs
    content: Crear specs/2026-06-trabajo-integrador/ con spec.md, plan.md, tasks.md y presentation-notes.md (baseline + narrativa harness)
    status: completed
  - id: backend-scaffold
    content: "Scaffold backend: solution + proyectos Api/Business/Data con referencias y Program.cs (CORS, Swagger, SQLite)"
    status: completed
  - id: data-layer
    content: Implementar Producto, AppDbContext, ProductoRepositorio CRUD completo + migración Initial
    status: completed
  - id: business-layer
    content: Implementar IProductoServicio/ProductoServicio con ABM y validaciones
    status: completed
  - id: api-layer
    content: Implementar ProductosController con GET/POST/PUT/DELETE y DTOs
    status: completed
  - id: frontend
    content: "Scaffold frontend Vite+React: api client, ProductosPage con listado/formulario/eliminar"
    status: completed
  - id: verify-close
    content: Actualizar db-schema.md, QUALITY_SCORE.md, product-specs index; ejecutar make verify
    status: completed
isProject: false
---

# Trabajo Integrador — Harness baseline + Producto ABM

## Estado inicial (baseline para la presentación)

El repositorio hoy es **solo harness**: infraestructura para desarrollo asistido por agentes, **sin código de aplicación**.


| Qué existe                                                                                  | Qué falta                             |
| ------------------------------------------------------------------------------------------- | ------------------------------------- |
| [AGENTS.md](AGENTS.md), [ARCHITECTURE.md](ARCHITECTURE.md), [Makefile](Makefile)            | Carpetas `backend/` y `frontend/`     |
| [scripts/verify.sh](scripts/verify.sh) — valida harness y hace skip del build si no hay app | Controllers, servicios, entidades, UI |
| `docs/` — arquitectura, estilo, testing, referencias .NET/EF/React                          | Specs de producto activas             |
| [specs/README.md](specs/README.md) — workflow spec/plan/tasks                               | Tests, CI                             |
| Cursor rules en [.cursor/rules/](.cursor/rules/)                                            | Base SQLite / migraciones             |


**Evidencia concreta para mostrar en vivo:**

```bash
make verify   # pasa fase "Harness verification"; app build = SKIP
ls backend frontend   # no existen
```

Calificaciones actuales en [docs/QUALITY_SCORE.md](docs/QUALITY_SCORE.md): Harness **B**, capas Api/Business/Data/Frontend **D**.

```mermaid
flowchart TB
  subgraph today [Estado actual]
    H[Harness docs scripts Makefile]
    V[make verify OK harness only]
  end
  subgraph missing [Sin implementar]
    BE[backend Api Business Data]
    FE[frontend React Vite]
    DB[(SQLite app.db)]
  end
  H --> V
  BE -.-> DB
  FE -.->|HTTP JSON| BE
```



---

## Mapeo requisitos de la consigna → implementación


| Requisito consigna                             | Entrega                                                                                                      |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| 1. API REST Web API con GET, POST, PUT, DELETE | `ProductosController` en [backend/src/Api/](backend/src/Api/)                                                |
| 2. Capa de datos                               | Proyecto `Data`: entidad `Producto`, `AppDbContext`, `ProductoRepositorio`, migraciones EF                   |
| 3. Lógica de negocio ABM                       | Proyecto `Business`: `IProductoServicio` / `ProductoServicio` (Listar, Obtener, Crear, Actualizar, Eliminar) |
| 4. Ruteo con URLs/paths                        | Convención `[Route("api/[controller]")]` → `/api/productos` y sub-rutas por id                               |
| 5. Frontend que interactúe con la API          | React + Vite: tabla de productos + formulario alta/edición + eliminar                                        |


Referencia oficial alineada: [First Web API tutorial (Microsoft)](https://learn.microsoft.com/en-us/aspnet/core/tutorials/first-web-api).

---

## Flujo Harness Engineering (narrativa para la presentación)

Este es el story arc que vas a poder contar paso a paso:

```mermaid
flowchart LR
  R[Requisitos consigna] --> S[spec.md]
  S --> P[plan.md + tasks.md]
  P --> I[Implementación por capas]
  I --> V[make verify]
  V --> D[Docs actualizados]
```



1. **Requisitos humanos** — compartiste la consigna (API REST, capas, ABM, frontend).
2. **Spec antes de código** — crear `[specs/2026-06-trabajo-integrador/](specs/2026-06-trabajo-integrador/)` con `spec.md`, `plan.md`, `tasks.md`.
3. **Agente lee contexto mínimo** — [AGENTS.md](AGENTS.md) apunta a [docs/architecture.md](docs/architecture.md) y referencias en `docs/references/`.
4. **Implementación en capas** — respetar `Api → Business → Data` (reglas en [ARCHITECTURE.md](ARCHITECTURE.md)).
5. **Verificación mecánica** — `make verify` corre harness + `dotnet build` + `npm run build`.
6. **Documentación viva** — actualizar [docs/generated/db-schema.md](docs/generated/db-schema.md) y [docs/QUALITY_SCORE.md](docs/QUALITY_SCORE.md).

**Documento para la presentación:** `[specs/2026-06-trabajo-integrador/presentation-notes.md](specs/2026-06-trabajo-integrador/presentation-notes.md)` con:

- Snapshot del estado inicial (comandos, árbol de archivos clave, qué hace `verify.sh`)
- Tabla requisito → archivo/capa
- Demo script sugerido (antes/después, `make dev`, Swagger, UI)
- Checklist final de cumplimiento

---

## Modelo de dominio: Producto

Entidad simple, alineada con [docs/references/efcore-sqlite-llms.txt](docs/references/efcore-sqlite-llms.txt):


| Campo    | Tipo    | Notas                      |
| -------- | ------- | -------------------------- |
| `Id`     | int     | PK autogenerada            |
| `Nombre` | string  | requerido, max 200         |
| `Precio` | decimal | validación > 0 en Business |


DTOs separados de la entidad EF (no exponer entidades en la API).

---

## API — endpoints y verbos HTTP

Base: `/api/productos`


| Verbo  | Ruta                  | Acción       |
| ------ | --------------------- | ------------ |
| GET    | `/api/productos`      | Listar todos |
| GET    | `/api/productos/{id}` | Obtener uno  |
| POST   | `/api/productos`      | Alta         |
| PUT    | `/api/productos/{id}` | Modificación |
| DELETE | `/api/productos/{id}` | Baja         |


Configuración Api ([docs/references/dotnet-aspnetcore-llms.txt](docs/references/dotnet-aspnetcore-llms.txt)):

- Swagger en Development
- CORS para `http://localhost:5173`
- SQLite en `ContentRootPath/app.db`
- DI: repositorio + servicio + DbContext

---

## Backend — estructura a scaffoldear

```
backend/
  TrabajoIntegrador.slnx
  src/
    Api/           Program.cs, ProductosController, DTOs, DI
    Business/      IProductoServicio, ProductoServicio, excepciones de dominio
    Data/          Producto.cs, AppDbContext, IProductoRepositorio, ProductoRepositorio, Migrations/
  tests/
    Api.Tests/     (opcional mínimo: 1 integration test GET /api/productos)
```

**Capa Data** — extender el patrón de referencia con métodos faltantes para ABM completo:

- `ActualizarAsync`, `EliminarAsync` además de `Listar`, `ObtenerPorId`, `Agregar`, `GuardarCambios`

**Capa Business** — orquesta ABM; valida reglas (nombre no vacío, precio válido); mapea entidad ↔ DTO.

**Capa Api** — controller delgado; mapea excepciones a 404/400/204.

Comando EF post-scaffold (desde [docs/architecture.md](docs/architecture.md)):

```bash
dotnet ef migrations add Initial \
  --project backend/src/Data/Data.csproj \
  --startup-project backend/src/Api/Api.csproj \
  --output-dir Migrations
dotnet ef database update \
  --project backend/src/Data/Data.csproj \
  --startup-project backend/src/Api/Api.csproj
```

---

## Frontend — React + Vite

Estructura según [docs/FRONTEND.md](docs/FRONTEND.md):

```
frontend/
  src/
    api/productos.ts      # fetch wrapper (GET/POST/PUT/DELETE)
    types/producto.ts     # tipos TS = DTOs API
    pages/ProductosPage.tsx
    components/           # tabla, formulario, botones
  .env.development        # VITE_API_URL=http://localhost:5xxx
```

UI mínima para la consigna:

- Listado en tabla (GET)
- Formulario crear/editar (POST/PUT)
- Botón eliminar con confirmación (DELETE)
- Estados loading / error visibles

Sin acceso directo a SQLite desde el frontend.

---

## Fases de implementación (orden en `plan.md` / `tasks.md`)

1. **Documentación harness** — spec + plan + tasks + `presentation-notes.md`
2. **Scaffold backend** — solution, 3 proyectos, referencias, `Program.cs` base
3. **Data** — entidad, DbContext, repositorio CRUD, migración inicial
4. **Business** — servicio ABM + validaciones
5. **Api** — controller con 5 endpoints, CORS, Swagger
6. **Frontend** — Vite scaffold, cliente API, página Productos
7. **Cierre** — regenerar `db-schema.md`, actualizar `QUALITY_SCORE.md` y `docs/product-specs/index.md`, `make verify`

---

## Demo sugerida para la presentación (~10 min)


| Paso | Qué mostrar                                                        |
| ---- | ------------------------------------------------------------------ |
| 1    | Repo inicial: `make verify`, árbol sin `backend/`/`frontend/`      |
| 2    | Carpeta `specs/2026-06-trabajo-integrador/` — spec antes de código |
| 3    | `AGENTS.md` + `make verify` como “quality gate”                    |
| 4    | Tras implementación: `make dev` → Swagger + UI en localhost:5173   |
| 5    | ABM en vivo: crear producto → editar → eliminar                    |
| 6    | Código por capas: Controller → Servicio → Repositorio → DbContext  |
| 7    | `make verify` verde con build backend + frontend                   |


---

## Archivos clave a tocar al implementar


| Archivo / carpeta                                                      | Rol                                       |
| ---------------------------------------------------------------------- | ----------------------------------------- |
| [specs/2026-06-trabajo-integrador/](specs/2026-06-trabajo-integrador/) | Spec, plan, tasks, presentation-notes     |
| [backend/](backend/)                                                   | Toda la solución .NET                     |
| [frontend/](frontend/)                                                 | SPA React                                 |
| [docs/generated/db-schema.md](docs/generated/db-schema.md)             | Esquema Producto post-migración           |
| [docs/QUALITY_SCORE.md](docs/QUALITY_SCORE.md)                         | Subir grades de capas a B/C               |
| [docs/product-specs/index.md](docs/product-specs/index.md)             | Enlazar spec activa                       |
| [Makefile](Makefile) / [scripts/dev.sh](scripts/dev.sh)                | Ya preparados; funcionarán al existir app |


No editar a mano otros archivos bajo `docs/generated/` salvo `db-schema.md` según convención del repo.

---

## Riesgos / decisiones ya tomadas

- **Entidad:** Producto (confirmado).
- **Doc de presentación:** `presentation-notes.md` en la spec (confirmado).
- **Estilo UI:** minimalista sin Tailwind a menos que lo pidas — CSS simple o módulos para mantener scope chico.
- **Tests:** mínimo recomendado (1 integration test API) para demostrar harness de calidad; no bloqueante para la consigna académica.

