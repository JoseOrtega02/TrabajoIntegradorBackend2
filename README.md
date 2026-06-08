# Trabajo Integrador

Proyecto integrador de la facultad: backend **.NET 10 Web API**, frontend **React (Vite)** y base de datos **SQLite** con Entity Framework Core.

> El repositorio incluye el **harness de ingeniería**, un **ABM en capas** y un **ecommerce brutalista** (grid bento, carrito, checkout simulado, JWT admin e imágenes). Specs en [`specs/`](specs/).

## Stack

| Capa | Tecnología |
|------|------------|
| API | ASP.NET Core Web API (.NET 10), JWT Bearer, static files |
| Lógica de negocio | Proyecto Business (`ProductoServicio`, `AuthServicio`) |
| Persistencia | EF Core + SQLite |
| Frontend | React 19 + TypeScript + Vite + React Router |

Arquitectura en capas alineada con el práctico MVC en capas de la materia. Detalle técnico en [ARCHITECTURE.md](ARCHITECTURE.md) (inglés, orientado a agentes).

## Funcionalidades

| Área | Descripción |
|------|-------------|
| Tienda pública | Catálogo en grid bento brutalista (`/`) |
| Detalle | Ficha de producto (`/producto/:id`) |
| Carrito | Persistido en `localStorage` (`/carrito`) |
| Checkout | Resumen y confirmación simulada (`/checkout`) |
| Admin | CRUD de productos + upload de imágenes (`/admin/productos`) |
| Auth | Login JWT; mutaciones API protegidas con rol `Admin` |

Specs implementadas:

- [`specs/2026-06-trabajo-integrador/`](specs/2026-06-trabajo-integrador/) — ABM REST en capas (consigna facultad)
- [`specs/2026-06-ecommerce-brutalist/`](specs/2026-06-ecommerce-brutalist/) — storefront, carrito, auth, imágenes

## Harness de ingeniería

Este repositorio sigue el enfoque de **Harness Engineering**. Referencias:

- [harness-engineering.ai](https://harness-engineering.ai/)
- [OpenAI — Harness Engineering (es)](https://openai.com/es-419/index/harness-engineering/)

En el repo:

- **`AGENTS.md`** — mapa de instrucciones para agentes de IA (inglés, ~100 líneas).
- **`docs/`** — documentación profunda con divulgación progresiva.
- **`specs/`** — especificaciones por feature antes de implementar.
- **`scripts/verify.sh`** — verificación mecánica del harness y build de backend/frontend.

Los humanos leen este README; los agentes leen `AGENTS.md` y solo cargan los docs que necesitan.

## Requisitos

- [.NET SDK 10](https://dotnet.microsoft.com/download)
- [Node.js 20+](https://nodejs.org/)
- Herramienta global **dotnet-ef**:

```bash
dotnet tool install --global dotnet-ef
export PATH="$PATH:$HOME/.dotnet/tools"
```

## Comandos

```bash
make verify   # Harness + build backend y frontend
make dev      # API (5005) + Vite (5173)
make test     # Tests (cuando existan)
make lint     # Lint/format
make build    # Compilar backend y frontend
```

## Flujo de trabajo con specs

1. Definir requisitos → el agente crea `specs/2026-06-<feature>/spec.md`.
2. Plan y tareas en el mismo directorio.
3. Implementación siguiendo [ARCHITECTURE.md](ARCHITECTURE.md).
4. `make verify` antes de dar por terminado.

Guía para humanos: [docs/product-specs/README.md](docs/product-specs/README.md).

## Ejecutar la app

```bash
make dev
```

| Servicio | URL |
|----------|-----|
| Tienda | http://localhost:5173 |
| Carrito | http://localhost:5173/carrito |
| Admin login | http://localhost:5173/admin/login |
| API / Swagger | http://localhost:5005/swagger |

**Credenciales admin (solo desarrollo):** usuario `admin`, contraseña `Admin123!` (configuradas en `backend/src/Api/appsettings.json`). En el primer arranque se crea el usuario admin en SQLite con la contraseña hasheada con BCrypt; el valor en config solo se usa para el seed inicial.

## API (resumen)

| Método | Ruta | Auth | Uso |
|--------|------|------|-----|
| GET | `/api/productos` | No | Catálogo |
| GET | `/api/productos/{id}` | No | Detalle |
| POST | `/api/auth/login` | No | Obtener JWT |
| POST/PUT/DELETE | `/api/productos` | Admin | ABM |
| POST | `/api/productos/{id}/imagen` | Admin | Subir imagen |
| GET | `/uploads/productos/*` | No | Servir imágenes |

Auth documentada en [docs/adr/0002-jwt-admin-auth.md](docs/adr/0002-jwt-admin-auth.md).

## Presentación

Notas completas para demo y defensa (español, archivos a mostrar, guión paso a paso):

- **[`specs/2026-06-trabajo-integrador/notas-presentacion-completa.md`](specs/2026-06-trabajo-integrador/notas-presentacion-completa.md)** — documento principal
- [`specs/2026-06-trabajo-integrador/presentation-notes.md`](specs/2026-06-trabajo-integrador/presentation-notes.md) — resumen corto (Fase 1 + Fase 2)
