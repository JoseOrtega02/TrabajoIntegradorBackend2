# Trabajo Integrador

Proyecto integrador de la facultad: backend **.NET 10 Web API**, frontend **React (Vite)** y base de datos **SQLite** con Entity Framework Core.

> El repositorio incluye el **harness de ingeniería**, el ABM en capas y un **ecommerce brutalista** (bento grid, carrito, JWT admin, imágenes). Specs en [`specs/`](specs/).

## Stack planificado

| Capa | Tecnología |
|------|------------|
| API | ASP.NET Core Web API (.NET 10) |
| Lógica de negocio | Proyecto Business en capas |
| Persistencia | EF Core + SQLite |
| Frontend | React + TypeScript + Vite |

Arquitectura en capas alineada con el práctico MVC en capas de la materia. Detalle técnico en [ARCHITECTURE.md](ARCHITECTURE.md) (inglés, orientado a agentes).

## Harness de ingeniería

Este repositorio sigue el enfoque de [Harness Engineering](https://openai.com/index/harness-engineering/):

- **`AGENTS.md`** — mapa de instrucciones para agentes de IA (inglés, ~100 líneas).
- **`docs/`** — documentación profunda con divulgación progresiva.
- **`specs/`** — especificaciones por feature antes de implementar.
- **`scripts/verify.sh`** — verificación mecánica del harness y, más adelante, del build.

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
make verify   # Verificar harness (y build/tests cuando exista la app)
make dev      # Servidores de desarrollo (cuando exista la app)
make test     # Tests (cuando existan)
make lint     # Lint/format (cuando exista la app)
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

- API: http://localhost:5005 (Swagger en `/swagger`)
- Frontend: http://localhost:5173 (tienda brutalista)
- Admin: http://localhost:5173/admin/login — usuario `admin`, contraseña `Admin123!`

Notas para la presentación: [`specs/2026-06-trabajo-integrador/presentation-notes.md`](specs/2026-06-trabajo-integrador/presentation-notes.md)
