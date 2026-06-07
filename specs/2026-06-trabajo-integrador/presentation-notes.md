# Presentation Notes — Harness baseline → Producto ABM

Use this document for slides or live demo narration.

## 1. Estado inicial (antes de implementar)

El repositorio arrancó como **harness only**: infraestructura para desarrollo asistido por agentes, sin aplicación.

### Qué había

| Artefacto | Propósito |
|-----------|-----------|
| `AGENTS.md` | Mapa de instrucciones para agentes (~100 líneas) |
| `ARCHITECTURE.md` | Arquitectura planificada en capas |
| `Makefile` + `scripts/verify.sh` | Quality gate mecánico |
| `docs/` | Arquitectura, estilo, referencias .NET/EF/React |
| `specs/README.md` | Workflow spec → plan → tasks → implement |
| `.cursor/rules/` | Guardrails para Cursor |

### Qué no había

- Carpetas `backend/` y `frontend/`
- Controllers, servicios, entidades, UI
- Base SQLite ni migraciones EF

### Comandos para demostrar el baseline

```bash
make verify
# OK: harness checks pass
# SKIP: backend/frontend build (app not scaffolded)

ls backend frontend
# No such file or directory
```

### Calidad inicial (`docs/QUALITY_SCORE.md`)

- Harness: **B**
- Api, Business, Data, Frontend, Tests: **D**

---

## 2. Qué es Harness Engineering

Enfoque inspirado en [OpenAI Harness Engineering](https://openai.com/index/harness-engineering/):

1. **Contexto acotado** — `AGENTS.md` apunta a docs profundos solo cuando hacen falta
2. **Spec antes de código** — requisitos en `specs/` con criterios de aceptación
3. **Verificación automática** — `make verify` no deja mergear un repo roto
4. **Capas documentadas** — Api → Business → Data, sin atajos

Flujo:

```
Requisitos → spec.md → plan.md + tasks.md → implementación → make verify → docs actualizados
```

---

## 3. Mapeo consigna → entrega

| # Consigna | Cómo se cumple |
|------------|----------------|
| API REST con GET, POST, PUT, DELETE | `ProductosController` en `/api/productos` |
| Capa de datos | Proyecto `Data`: EF Core, `Producto`, repositorio |
| Lógica de negocio ABM | Proyecto `Business`: `ProductoServicio` |
| Ruteo | `[Route("api/[controller]")]` |
| Frontend | React + Vite: tabla + formulario + eliminar |

Referencia: [First Web API (Microsoft)](https://learn.microsoft.com/en-us/aspnet/core/tutorials/first-web-api)

---

## 4. Demo script sugerido (~10 min)

| Min | Acción |
|-----|--------|
| 0–2 | Mostrar repo inicial: `make verify`, explicar harness |
| 2–3 | Abrir `specs/2026-06-trabajo-integrador/spec.md` — spec antes de código |
| 3–4 | Mostrar `AGENTS.md` y arquitectura en capas |
| 4–6 | `make dev` → Swagger (`/swagger`) + UI (`http://localhost:5173`) |
| 6–8 | ABM en vivo: crear → editar → eliminar producto |
| 8–9 | Código: Controller → Servicio → Repositorio → DbContext |
| 9–10 | `make verify` verde con build backend + frontend |

---

## 5. Arquitectura final

```
frontend (React)  ──HTTP/JSON──►  Api (Controllers)
                                      │
                                      ▼
                                 Business (Servicios)
                                      │
                                      ▼
                                 Data (EF Core + SQLite)
```

Endpoints:

| Verbo | Ruta | Acción |
|-------|------|--------|
| GET | `/api/productos` | Listar |
| GET | `/api/productos/{id}` | Obtener |
| POST | `/api/productos` | Alta |
| PUT | `/api/productos/{id}` | Modificación |
| DELETE | `/api/productos/{id}` | Baja |

---

## 6. Checklist de cumplimiento

- [x] GET list y GET by id funcionan
- [x] POST crea producto (201)
- [x] PUT actualiza producto existente
- [x] DELETE elimina producto
- [x] Capa Data con EF Core + SQLite
- [x] Capa Business con validaciones
- [x] Frontend consume la API (no toca la DB)
- [x] `make verify` pasa

---

## 7. Archivos clave post-implementación

| Ruta | Rol |
|------|-----|
| `backend/src/Api/Controllers/ProductosController.cs` | HTTP boundary |
| `backend/src/Business/Services/ProductoServicio.cs` | ABM + validación |
| `backend/src/Data/Repositories/ProductoRepositorio.cs` | Persistencia |
| `frontend/src/pages/AdminProductsPage.tsx` | UI CRUD admin |

---

## 8. Fase 2 — Ecommerce brutalista

- Tienda pública con **grid bento** en `/`
- Carrito + checkout simulado (`/carrito`, `/checkout`)
- Login admin JWT en `/admin/login` (dev: `admin` / `Admin123!`)
- Upload de imágenes → `/uploads/productos/`
- Spec: [`specs/2026-06-ecommerce-brutalist/spec.md`](../2026-06-ecommerce-brutalist/spec.md)
