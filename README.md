# Trabajo Integrador

Proyecto integrador de la facultad: backend **.NET 10 Web API**, frontend **React (Vite)** y base de datos **SQLite** con Entity Framework Core.

> Los requisitos funcionales del producto se definirán en una etapa posterior. Por ahora el repositorio contiene el **harness de ingeniería** para desarrollo asistido por agentes de IA.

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

## Próximos pasos

Cuando compartas los requisitos del trabajo integrador, se creará la spec correspondiente y se scaffoldará `backend/` y `frontend/` según la arquitectura documentada.
