# Notas de presentación completas — Trabajo Integrador

Documento para slides, demo en vivo o defensa oral. Todo el proyecto explicado en español, con archivos concretos para abrir en el IDE o en pantalla.

---

## Índice

1. [Resumen ejecutivo](#1-resumen-ejecutivo)
2. [Estado inicial: solo harness](#2-estado-inicial-solo-harness)
3. [Qué es Harness Engineering](#3-qué-es-harness-engineering)
4. [Stack y arquitectura](#4-stack-y-arquitectura)
5. [Fase 1 — ABM Productos (consigna facultad)](#5-fase-1--abm-productos-consigna-facultad)
6. [Fase 2 — Ecommerce brutalista](#6-fase-2--ecommerce-brutalist)
7. [Fase 3 — Auth en base de datos con BCrypt](#7-fase-3--auth-en-base-de-datos-con-bcrypt)
8. [Demo en vivo — guión paso a paso](#8-demo-en-vivo--guión-paso-a-paso)
9. [URLs, credenciales y comandos](#9-urls-credenciales-y-comandos)
10. [API REST — endpoints](#10-api-rest--endpoints)
11. [Base de datos](#11-base-de-datos)
12. [Archivos clave para mostrar](#12-archivos-clave-para-mostrar)
13. [Specs y documentación del repo](#13-specs-y-documentación-del-repo)
14. [Checklist de cumplimiento](#14-checklist-de-cumplimiento)
15. [Preguntas frecuentes del evaluador](#15-preguntas-frecuentes-del-evaluador)
16. [Calidad actual y próximos pasos](#16-calidad-actual-y-próximos-pasos)

---

## 1. Resumen ejecutivo

**Proyecto:** aplicación full-stack para la materia *Trabajo Integrador*.

**Qué entrega:**


| Entrega               | Descripción                                                                      |
| --------------------- | -------------------------------------------------------------------------------- |
| Harness de ingeniería | Repo preparado para desarrollo asistido por agentes, con verificación automática |
| ABM en capas          | API REST .NET 10 + EF Core + SQLite + React                                      |
| Ecommerce brutalista  | Tienda pública, carrito, checkout simulado, admin con JWT e imágenes             |
| Seguridad admin       | Usuario admin persistido en SQLite con contraseña hasheada (BCrypt)              |


**Mensaje central para la presentación:** no es solo “una API con CRUD”; es un flujo de trabajo profesional (spec → implementación → verify) sobre una arquitectura en capas bien delimitada.

---

## 2. Estado inicial: solo harness

Antes de escribir código de aplicación, el repositorio era **infraestructura sin app**.

### Qué había


| Artefacto                | Para qué sirve                                        | Archivo                                                                      |
| ------------------------ | ----------------------------------------------------- | ---------------------------------------------------------------------------- |
| Mapa para agentes        | Instrucciones cortas que apuntan a docs profundos     | `[AGENTS.md](../../AGENTS.md)`                                               |
| Arquitectura planificada | Capas Api → Business → Data                           | `[ARCHITECTURE.md](../../ARCHITECTURE.md)`                                   |
| Quality gate             | Verificación mecánica antes de dar por terminado      | `[Makefile](../../Makefile)`, `[scripts/verify.sh](../../scripts/verify.sh)` |
| Documentación            | Estilo, testing, diseño, referencias                  | `[docs/](../../docs/)`                                                       |
| Workflow de features     | Spec antes de código                                  | `[specs/README.md](../README.md)`                                            |
| Reglas Cursor            | Guardrails para no romper capas ni commitear secretos | `[.cursor/rules/](../../.cursor/rules/)`                                     |


### Qué no había

- Carpetas `backend/` y `frontend/`
- Controllers, servicios, entidades, UI
- Base SQLite ni migraciones EF

### Cómo demostrar el contraste (opcional)

Si querés mostrar la evolución del repo:

```bash
# Hoy: build completo
make verify

# En el commit inicial solo pasaban checks del harness
git log --oneline
```

---

## 3. Qué es Harness Engineering

Enfoque inspirado en [OpenAI Harness Engineering](https://openai.com/index/harness-engineering/):

1. **Contexto acotado** — `AGENTS.md` resume; el detalle vive en `docs/` y se carga solo cuando hace falta.
2. **Spec antes de código** — cada feature tiene requisitos y criterios de aceptación en `specs/`.
3. **Verificación automática** — `make verify` valida harness + compilación backend y frontend.
4. **Capas documentadas** — Api → Business → Data, sin atajos (el frontend nunca toca la DB).

### Flujo de trabajo

```
Requisitos → spec.md → plan.md + tasks.md → implementación → make verify → docs actualizados
```

### Archivos para mostrar este concepto


| Orden sugerido | Archivo                                                                               | Qué decir                                                 |
| -------------- | ------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| 1              | `[specs/2026-06-trabajo-integrador/spec.md](spec.md)`                                 | “Primero definimos el ABM y los criterios de aceptación.” |
| 2              | `[specs/2026-06-ecommerce-brutalist/spec.md](../2026-06-ecommerce-brutalist/spec.md)` | “Después extendimos con tienda, auth e imágenes.”         |
| 3              | `[specs/2026-06-admin-db-auth/spec.md](../2026-06-admin-db-auth/spec.md)`             | “Por último, el admin pasó a guardarse en DB con hash.”   |
| 4              | `[AGENTS.md](../../AGENTS.md)`                                                        | “Los agentes leen esto primero; los humanos el README.”   |
| 5              | `[scripts/verify.sh](../../scripts/verify.sh)`                                        | “El gate no deja mergear un repo roto.”                   |


---

## 4. Stack y arquitectura

### Stack


| Capa              | Tecnología                                                     |
| ----------------- | -------------------------------------------------------------- |
| API               | ASP.NET Core Web API (.NET 10), JWT Bearer, archivos estáticos |
| Lógica de negocio | Proyecto `Business` (`ProductoServicio`, `AuthServicio`)       |
| Persistencia      | EF Core + SQLite                                               |
| Frontend          | React 19 + TypeScript + Vite + React Router                    |


### Diagrama de capas

```
┌─────────────────────────────────────────────────────────┐
│  frontend/ (React + Vite)                               │
│  - Tienda, carrito, checkout, admin                     │
│  - HTTP/JSON → API (nunca accede a SQLite)              │
└──────────────────────────┬──────────────────────────────┘
                           │ fetch / Bearer JWT
                           ▼
┌─────────────────────────────────────────────────────────┐
│  backend/src/Api/                                       │
│  - Controllers, Program.cs, JWT, CORS, Swagger          │
│  - Sirve imágenes desde wwwroot/uploads/productos/      │
└──────────────────────────┬──────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│  backend/src/Business/                                  │
│  - Servicios, DTOs, validaciones, emisión JWT           │
│  - BCrypt para verificar contraseñas                    │
└──────────────────────────┬──────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│  backend/src/Data/                                      │
│  - Entidades, DbContext, repositorios, migraciones      │
│  - SQLite: backend/src/Api/app.db                       │
└─────────────────────────────────────────────────────────┘
```

### Reglas de dependencia (importante para la defensa)

- `Api` → `Business` → `Data` (solo en esa dirección)
- **Prohibido:** Api → Data directo, Business → Api, frontend → SQLite
- Detalle: `[docs/architecture.md](../../docs/architecture.md)`

### Punto de entrada del backend


| Archivo                                                          | Qué mostrar                                           |
| ---------------------------------------------------------------- | ----------------------------------------------------- |
| `[backend/src/Api/Program.cs](../../backend/src/Api/Program.cs)` | DI, JWT, CORS, migraciones, seed de admin y productos |


---

## 5. Fase 1 — ABM Productos (consigna facultad)

### Mapeo consigna → entrega


| # Consigna                          | Cómo se cumple                                                  |
| ----------------------------------- | --------------------------------------------------------------- |
| API REST con GET, POST, PUT, DELETE | `ProductosController` en `/api/productos`                       |
| Capa de datos                       | Proyecto `Data`: EF Core, entidad `Producto`, repositorio       |
| Lógica de negocio ABM               | Proyecto `Business`: `ProductoServicio`                         |
| Ruteo                               | `[Route("api/[controller]")]`                                   |
| Frontend                            | React: listado + formulario + eliminar (hoy en admin protegido) |


### Entidad y persistencia


| Archivo                                                                                                                | Rol                       |
| ---------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `[backend/src/Data/Entities/Producto.cs](../../backend/src/Data/Entities/Producto.cs)`                                 | Entidad EF                |
| `[backend/src/Data/AppDbContext.cs](../../backend/src/Data/AppDbContext.cs)`                                           | DbContext + configuración |
| `[backend/src/Data/Repositories/IProductoRepositorio.cs](../../backend/src/Data/Repositories/IProductoRepositorio.cs)` | Contrato del repositorio  |
| `[backend/src/Data/Repositories/ProductoRepositorio.cs](../../backend/src/Data/Repositories/ProductoRepositorio.cs)`   | Implementación EF         |
| `[backend/src/Data/Migrations/20260607201422_Initial.cs](../../backend/src/Data/Migrations/20260607201422_Initial.cs)` | Migración inicial         |


### Lógica de negocio


| Archivo                                                                                                                                      | Rol                                                 |
| -------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| `[backend/src/Business/Services/IProductoServicio.cs](../../backend/src/Business/Services/IProductoServicio.cs)`                             | Interfaz del servicio                               |
| `[backend/src/Business/Services/ProductoServicio.cs](../../backend/src/Business/Services/ProductoServicio.cs)`                               | ABM + validaciones (nombre obligatorio, precio > 0) |
| `[backend/src/Business/Dtos/ProductoDto.cs](../../backend/src/Business/Dtos/ProductoDto.cs)`                                                 | DTOs expuestos al API                               |
| `[backend/src/Business/Exceptions/ValidacionException.cs](../../backend/src/Business/Exceptions/ValidacionException.cs)`                     | Errores de validación                               |
| `[backend/src/Business/Exceptions/ProductoNoEncontradoException.cs](../../backend/src/Business/Exceptions/ProductoNoEncontradoException.cs)` | 404 de dominio                                      |


### Capa HTTP


| Archivo                                                                                                          | Rol                                                           |
| ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| `[backend/src/Api/Controllers/ProductosController.cs](../../backend/src/Api/Controllers/ProductosController.cs)` | Endpoints REST; mutaciones con `[Authorize(Roles = "Admin")]` |


### Recorrido de código sugerido (2 min)

```
ProductosController → ProductoServicio → ProductoRepositorio → AppDbContext → SQLite
```

Decir en voz alta: *“El controller no conoce EF; solo llama al servicio. El servicio no conoce HTTP; solo reglas de negocio y repositorio.”*

---

## 6. Fase 2 — Ecommerce brutalista

Extensión sobre el ABM: tienda pública + carrito + admin con JWT + imágenes.

### Rutas del frontend

Definidas en `[frontend/src/App.tsx](../../frontend/src/App.tsx)`:


| Ruta               | Página              | Auth          | Qué mostrar en demo        |
| ------------------ | ------------------- | ------------- | -------------------------- |
| `/`                | Tienda (grid bento) | Pública       | Catálogo brutalista        |
| `/producto/:id`    | Detalle             | Pública       | Ficha + agregar al carrito |
| `/carrito`         | Carrito             | Pública       | Cantidades, quitar ítems   |
| `/checkout`        | Checkout simulado   | Pública       | Resumen sin pago real      |
| `/admin/login`     | Login admin         | Pública       | Formulario JWT             |
| `/admin/productos` | CRUD admin          | JWT requerido | Alta/edición/baja + upload |


### Frontend — archivos por área

#### Tienda y diseño brutalista


| Archivo                                                                                                | Rol                                            |
| ------------------------------------------------------------------------------------------------------ | ---------------------------------------------- |
| `[frontend/src/pages/StorePage.tsx](../../frontend/src/pages/StorePage.tsx)`                           | Página principal del catálogo                  |
| `[frontend/src/components/store/BentoGrid.tsx](../../frontend/src/components/store/BentoGrid.tsx)`     | Grid bento                                     |
| `[frontend/src/components/store/BentoGrid.css](../../frontend/src/components/store/BentoGrid.css)`     | Estilos del grid                               |
| `[frontend/src/components/store/ProductCard.tsx](../../frontend/src/components/store/ProductCard.tsx)` | Tarjeta de producto                            |
| `[frontend/src/components/store/ProductCard.css](../../frontend/src/components/store/ProductCard.css)` | Estilos de tarjeta                             |
| `[frontend/src/styles/brutalist.css](../../frontend/src/styles/brutalist.css)`                         | Design system (bordes gruesos, alto contraste) |
| `[frontend/src/components/layout/Shell.tsx](../../frontend/src/components/layout/Shell.tsx)`           | Layout común (nav, footer)                     |
| `[frontend/src/components/layout/Shell.css](../../frontend/src/components/layout/Shell.css)`           | Estilos del shell                              |


#### Carrito y checkout


| Archivo                                                                                      | Rol                                 |
| -------------------------------------------------------------------------------------------- | ----------------------------------- |
| `[frontend/src/context/CartContext.tsx](../../frontend/src/context/CartContext.tsx)`         | Estado del carrito + `localStorage` |
| `[frontend/src/types/cart.ts](../../frontend/src/types/cart.ts)`                             | Tipos del carrito                   |
| `[frontend/src/pages/CartPage.tsx](../../frontend/src/pages/CartPage.tsx)`                   | Vista del carrito                   |
| `[frontend/src/pages/CheckoutPage.tsx](../../frontend/src/pages/CheckoutPage.tsx)`           | Confirmación simulada               |
| `[frontend/src/pages/ProductDetailPage.tsx](../../frontend/src/pages/ProductDetailPage.tsx)` | Detalle de producto                 |


#### Admin y autenticación (frontend)


| Archivo                                                                                                    | Rol                                   |
| ---------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| `[frontend/src/context/AuthContext.tsx](../../frontend/src/context/AuthContext.tsx)`                       | JWT en `sessionStorage`, login/logout |
| `[frontend/src/api/auth.ts](../../frontend/src/api/auth.ts)`                                               | `POST /api/auth/login`                |
| `[frontend/src/api/client.ts](../../frontend/src/api/client.ts)`                                           | Cliente HTTP con Bearer en mutaciones |
| `[frontend/src/api/productos.ts](../../frontend/src/api/productos.ts)`                                     | Llamadas al ABM                       |
| `[frontend/src/api/config.ts](../../frontend/src/api/config.ts)`                                           | URL base de la API                    |
| `[frontend/src/pages/AdminLoginPage.tsx](../../frontend/src/pages/AdminLoginPage.tsx)`                     | Formulario de login                   |
| `[frontend/src/pages/AdminProductsPage.tsx](../../frontend/src/pages/AdminProductsPage.tsx)`               | CRUD + upload de imagen               |
| `[frontend/src/components/auth/ProtectedRoute.tsx](../../frontend/src/components/auth/ProtectedRoute.tsx)` | Redirige a login si no hay JWT        |


#### Tipos compartidos


| Archivo                                                                  | Rol                                  |
| ------------------------------------------------------------------------ | ------------------------------------ |
| `[frontend/src/types/producto.ts](../../frontend/src/types/producto.ts)` | Tipos alineados con DTOs del backend |
| `[frontend/src/main.tsx](../../frontend/src/main.tsx)`                   | Bootstrap de React                   |


### Backend — auth JWT e imágenes


| Archivo                                                                                                                                    | Rol                                       |
| ------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------- |
| `[backend/src/Api/Controllers/AuthController.cs](../../backend/src/Api/Controllers/AuthController.cs)`                                     | `POST /api/auth/login`                    |
| `[backend/src/Business/Services/AuthServicio.cs](../../backend/src/Business/Services/AuthServicio.cs)`                                     | Valida credenciales y emite JWT           |
| `[backend/src/Business/Services/IAuthServicio.cs](../../backend/src/Business/Services/IAuthServicio.cs)`                                   | Contrato del servicio de auth             |
| `[backend/src/Business/Auth/JwtSettings.cs](../../backend/src/Business/Auth/JwtSettings.cs)`                                               | Config JWT (issuer, audience, expiración) |
| `[backend/src/Data/Migrations/20260607204122_AddProductoImagen.cs](../../backend/src/Data/Migrations/20260607204122_AddProductoImagen.cs)` | Columnas `Descripcion`, `ImagenUrl`       |
| `[backend/src/Data/Seed/DbSeeder.cs](../../backend/src/Data/Seed/DbSeeder.cs)`                                                             | Productos demo si la tabla está vacía     |
| `[backend/src/Api/wwwroot/uploads/productos/](../../backend/src/Api/wwwroot/uploads/productos/)`                                           | Carpeta de imágenes subidas               |


### Qué decir sobre imágenes

- Upload: `POST /api/productos/{id}/imagen` (solo admin, multipart)
- Formatos: jpg, png, webp; límite ~5 MB
- Servidas en: `/uploads/productos/{archivo}`

### ADR de auth JWT


| Archivo                                                                    | Rol                                        |
| -------------------------------------------------------------------------- | ------------------------------------------ |
| `[docs/adr/0002-jwt-admin-auth.md](../../docs/adr/0002-jwt-admin-auth.md)` | Decisión: JWT en lugar de ASP.NET Identity |


---

## 7. Fase 3 — Auth en base de datos con BCrypt

**Problema que resuelve:** antes el login comparaba usuario/contraseña en texto plano desde `appsettings.json`. Ahora el admin vive en SQLite y la contraseña se guarda hasheada.

### Flujo actual

```
Primer arranque:
  appsettings Admin:Password → BCrypt.Hash → fila en Usuarios

Login:
  POST /api/auth/login → busca Usuario por username → BCrypt.Verify → JWT
```

### Entidad y migración


| Archivo                                                                                                                                | Rol                                                |
| -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `[backend/src/Data/Entities/Usuario.cs](../../backend/src/Data/Entities/Usuario.cs)`                                                   | Entidad admin (`Username`, `PasswordHash`, `Role`) |
| `[backend/src/Data/Repositories/IUsuarioRepositorio.cs](../../backend/src/Data/Repositories/IUsuarioRepositorio.cs)`                   | Buscar por username                                |
| `[backend/src/Data/Repositories/UsuarioRepositorio.cs](../../backend/src/Data/Repositories/UsuarioRepositorio.cs)`                     | Implementación                                     |
| `[backend/src/Data/Migrations/20260607212008_AddUsuarioAdmin.cs](../../backend/src/Data/Migrations/20260607212008_AddUsuarioAdmin.cs)` | Tabla `Usuarios`                                   |


### Hashing (Business)


| Archivo                                                                                                        | Rol                                     |
| -------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| `[backend/src/Business/Auth/IPasswordHasher.cs](../../backend/src/Business/Auth/IPasswordHasher.cs)`           | Abstracción Hash / Verify               |
| `[backend/src/Business/Auth/BcryptPasswordHasher.cs](../../backend/src/Business/Auth/BcryptPasswordHasher.cs)` | Implementación BCrypt                   |
| `[backend/src/Business/Auth/AdminSettings.cs](../../backend/src/Business/Auth/AdminSettings.cs)`               | Credenciales **solo para seed inicial** |


### Seed del admin

En `[backend/src/Api/Program.cs](../../backend/src/Api/Program.cs)`, después de `Migrate()`:

- Si no existe el usuario configurado → se crea con `PasswordHash = hasher.Hash(admin.Password)`
- La contraseña en config **no** se usa en runtime para comparar login

### Cómo demostrar BCrypt en vivo

```bash
# Con la API levantada al menos una vez:
sqlite3 backend/src/Api/app.db "SELECT Username, substr(PasswordHash,1,7), Role FROM Usuarios;"
# Debe verse algo como: admin|$2a$12$|Admin
```

**Aclaración para el evaluador:** se usa **hash** (irreversible), no **cifrado** (reversible). BCrypt es el estándar para contraseñas.

### Config de desarrollo


| Archivo                                                                      | Contenido relevante                         |
| ---------------------------------------------------------------------------- | ------------------------------------------- |
| `[backend/src/Api/appsettings.json](../../backend/src/Api/appsettings.json)` | `Admin:Username`, `Admin:Password`, `Jwt:`* |


Credenciales dev: `admin` / `Admin123!` — override en `appsettings.Development.json` o user secrets para no commitear producción.

---

## 8. Demo en vivo — guión paso a paso

Duración sugerida: **15–20 minutos**.


| Min   | Acción                                    | Archivos / pantalla                                                                            |
| ----- | ----------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 0–2   | Contexto: harness + specs antes de código | `AGENTS.md`, `specs/2026-06-trabajo-integrador/spec.md`                                        |
| 2–3   | Arquitectura en capas (diagrama)          | `ARCHITECTURE.md` o slide del diagrama de este doc                                             |
| 3–4   | `make verify` en terminal                 | Debe terminar en **All checks passed**                                                         |
| 4–5   | Levantar app: `make dev`                  | Terminal split: API + Vite                                                                     |
| 5–7   | **Tienda pública**                        | [http://localhost:5173](http://localhost:5173) — grid bento, entrar a un producto              |
| 7–8   | **Carrito**                               | Agregar producto → `/carrito` → cambiar cantidad                                               |
| 8–9   | **Checkout simulado**                     | `/checkout` — resumen sin pago                                                                 |
| 9–10  | **Swagger**                               | [http://localhost:5005/swagger](http://localhost:5005/swagger) — GET productos público         |
| 10–11 | **Auth**                                  | Intentar POST producto sin JWT → 401 en Swagger                                                |
| 11–12 | **Login admin**                           | [http://localhost:5173/admin/login](http://localhost:5173/admin/login) — `admin` / `Admin123!` |
| 12–14 | **ABM admin**                             | `/admin/productos` — crear, editar, eliminar                                                   |
| 14–15 | **Upload imagen**                         | Subir jpg/png → ver en tienda                                                                  |
| 15–17 | **Código en capas**                       | Abrir `ProductosController` → `ProductoServicio` → `ProductoRepositorio`                       |
| 17–18 | **Auth en DB**                            | Mostrar `AuthServicio`, `Usuario.cs`, hash en SQLite                                           |
| 18–20 | Cierre                                    | `make verify`, checklist de cumplimiento, preguntas                                            |


### Plan B si falla algo en vivo


| Problema          | Solución rápida                                             |
| ----------------- | ----------------------------------------------------------- |
| API no arranca    | `dotnet build backend/` y revisar puerto 5005 libre         |
| Frontend no carga | `cd frontend && npm install && npm run dev`                 |
| Login falla       | Borrar `backend/src/Api/app.db` y reiniciar API (re-seed)   |
| Sin productos     | Reiniciar API; `DbSeeder` carga demo si la tabla está vacía |


---

## 9. URLs, credenciales y comandos

### URLs (con `make dev`)


| Servicio        | URL                                                                            |
| --------------- | ------------------------------------------------------------------------------ |
| Tienda          | [http://localhost:5173](http://localhost:5173)                                 |
| Carrito         | [http://localhost:5173/carrito](http://localhost:5173/carrito)                 |
| Checkout        | [http://localhost:5173/checkout](http://localhost:5173/checkout)               |
| Login admin     | [http://localhost:5173/admin/login](http://localhost:5173/admin/login)         |
| Admin productos | [http://localhost:5173/admin/productos](http://localhost:5173/admin/productos) |
| API Swagger     | [http://localhost:5005/swagger](http://localhost:5005/swagger)                 |


### Credenciales admin (solo desarrollo)


| Campo      | Valor       |
| ---------- | ----------- |
| Usuario    | `admin`     |
| Contraseña | `Admin123!` |


La contraseña se hashea en SQLite en el **primer arranque**; el valor en config sirve solo para ese seed.

### Comandos esenciales

```bash
make verify    # Harness + build backend + frontend
make dev       # API (5005) + Vite (5173)
make build     # Compilar todo
make test      # Tests (aún no implementados)
make lint      # Formato / lint
```

### Requisitos previos

- .NET SDK 10
- Node.js 20+
- `dotnet-ef` global (para migraciones manuales)

---

## 10. API REST — endpoints


| Método | Ruta                         | Auth      | Uso                       |
| ------ | ---------------------------- | --------- | ------------------------- |
| GET    | `/api/productos`             | No        | Listar catálogo           |
| GET    | `/api/productos/{id}`        | No        | Detalle                   |
| POST   | `/api/productos`             | Admin JWT | Alta                      |
| PUT    | `/api/productos/{id}`        | Admin JWT | Modificación              |
| DELETE | `/api/productos/{id}`        | Admin JWT | Baja                      |
| POST   | `/api/productos/{id}/imagen` | Admin JWT | Subir imagen              |
| POST   | `/api/auth/login`            | No        | Obtener JWT               |
| GET    | `/uploads/productos/*`       | No        | Servir imágenes estáticas |


### Ejemplo login (curl)

```bash
curl -X POST http://localhost:5005/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"Admin123!"}'
```

Respuesta: `{ "token": "...", "expiresAt": "..." }`

---

## 11. Base de datos

- **Motor:** SQLite
- **Archivo:** `backend/src/Api/app.db`
- **Esquema documentado:** `[docs/generated/db-schema.md](../../docs/generated/db-schema.md)`

### Tablas


| Tabla       | Columnas principales                              |
| ----------- | ------------------------------------------------- |
| `Productos` | Id, Nombre, Descripcion, Precio, ImagenUrl        |
| `Usuarios`  | Id, Username (único), PasswordHash (BCrypt), Role |


### Migraciones (orden)


| Nombre            | Archivo                                                           |
| ----------------- | ----------------------------------------------------------------- |
| Initial           | `backend/src/Data/Migrations/20260607201422_Initial.cs`           |
| AddProductoImagen | `backend/src/Data/Migrations/20260607204122_AddProductoImagen.cs` |
| AddUsuarioAdmin   | `backend/src/Data/Migrations/20260607212008_AddUsuarioAdmin.cs`   |


---

## 12. Archivos clave para mostrar

Lista única para tener abierta en pestañas del IDE durante la defensa.

### Harness y proceso

```
AGENTS.md
ARCHITECTURE.md
Makefile
scripts/verify.sh
specs/2026-06-trabajo-integrador/spec.md
specs/2026-06-ecommerce-brutalist/spec.md
specs/2026-06-admin-db-auth/spec.md
docs/architecture.md
docs/adr/0002-jwt-admin-auth.md
docs/SECURITY.md
docs/generated/db-schema.md
```

### Backend — recorrido vertical completo

```
backend/src/Api/Program.cs
backend/src/Api/Controllers/ProductosController.cs
backend/src/Api/Controllers/AuthController.cs
backend/src/Business/Services/ProductoServicio.cs
backend/src/Business/Services/AuthServicio.cs
backend/src/Business/Auth/BcryptPasswordHasher.cs
backend/src/Data/AppDbContext.cs
backend/src/Data/Entities/Producto.cs
backend/src/Data/Entities/Usuario.cs
backend/src/Data/Repositories/ProductoRepositorio.cs
backend/src/Data/Repositories/UsuarioRepositorio.cs
backend/src/Data/Seed/DbSeeder.cs
```

### Frontend — recorrido por flujos

```
frontend/src/App.tsx
frontend/src/pages/StorePage.tsx
frontend/src/pages/CartPage.tsx
frontend/src/pages/CheckoutPage.tsx
frontend/src/pages/AdminLoginPage.tsx
frontend/src/pages/AdminProductsPage.tsx
frontend/src/context/CartContext.tsx
frontend/src/context/AuthContext.tsx
frontend/src/components/auth/ProtectedRoute.tsx
frontend/src/api/client.ts
frontend/src/styles/brutalist.css
```

---

## 13. Specs y documentación del repo


| Documento                                              | Idioma  | Audiencia                       |
| ------------------------------------------------------ | ------- | ------------------------------- |
| `[README.md](../../README.md)`                         | Español | Humanos — overview del proyecto |
| `[AGENTS.md](../../AGENTS.md)`                         | Inglés  | Agentes de IA                   |
| `[ARCHITECTURE.md](../../ARCHITECTURE.md)`             | Inglés  | Arquitectura técnica            |
| `[docs/FRONTEND.md](../../docs/FRONTEND.md)`           | Inglés  | Rutas y convenciones frontend   |
| `[docs/SECURITY.md](../../docs/SECURITY.md)`           | Inglés  | Auth, secretos, uploads         |
| `[docs/QUALITY_SCORE.md](../../docs/QUALITY_SCORE.md)` | Inglés  | Estado de calidad por capa      |


### Specs por feature


| Carpeta                                                                 | Feature                        |
| ----------------------------------------------------------------------- | ------------------------------ |
| `[specs/2026-06-trabajo-integrador/](.)`                                | ABM Productos (consigna)       |
| `[specs/2026-06-ecommerce-brutalist/](../2026-06-ecommerce-brutalist/)` | Tienda, carrito, JWT, imágenes |
| `[specs/2026-06-admin-db-auth/](../2026-06-admin-db-auth/)`             | Admin en DB + BCrypt           |


---

## 14. Checklist de cumplimiento

### Consigna ABM (Fase 1)

- [x] GET list y GET by id funcionan
- [x] POST crea producto (201)
- [x] PUT actualiza producto existente
- [x] DELETE elimina producto
- [x] Capa Data con EF Core + SQLite
- [x] Capa Business con validaciones
- [x] Frontend consume la API (no toca la DB)
- [x] Ruteo REST en controllers

### Ecommerce (Fase 2)

- [x] Catálogo brutalista en `/`
- [x] Detalle, carrito, checkout simulado
- [x] Login JWT admin
- [x] Mutaciones protegidas con rol `Admin`
- [x] Upload y serve de imágenes

### Seguridad admin (Fase 3)

- [x] Usuario admin en tabla `Usuarios`
- [x] Contraseña hasheada con BCrypt (no texto plano en DB)
- [x] Login valida contra hash en DB
- [x] Config `Admin:Password` solo para seed inicial

### Harness

- [x] Specs antes de implementar
- [x] `make verify` pasa (build backend + frontend)

---

## 15. Preguntas frecuentes del evaluador

**¿Por qué capas y no todo en el Controller?**  
Separación de responsabilidades: HTTP en Api, reglas en Business, persistencia en Data. Facilita testear y cambiar SQLite por otro motor sin tocar controllers.

**¿Por qué JWT y no cookies?**  
SPA en otro origen (Vite :5173, API :5005). JWT en header es más simple que CORS con credentials. Documentado en ADR 0002.

**¿Por qué no ASP.NET Identity?**  
Un solo admin; Identity sería sobredimensionado para el integrador. Tenemos entidad `Usuario` propia + BCrypt.

**¿El frontend accede a la base?**  
No. Solo HTTP/JSON hacia la API.

**¿Dónde se guarda el carrito?**  
En `localStorage` del navegador (`CartContext`). No hay órdenes en DB (fuera de scope).

**¿La contraseña está encriptada?**  
Está **hasheada** con BCrypt (one-way). No se puede “desencriptar”; solo verificar en login.

**¿Qué pasa si cambio la contraseña en appsettings?**  
Solo afecta al **seed** si el usuario admin aún no existe. Si ya hay fila en `Usuarios`, hay que actualizar el hash en DB o borrar `app.db` y reiniciar.

**¿Hay tests?**  
Aún no (`docs/QUALITY_SCORE.md` — Tests: D). El quality gate actual es `make verify` (compilación).

---

## 16. Calidad actual y próximos pasos

Según `[docs/QUALITY_SCORE.md](../../docs/QUALITY_SCORE.md)`:


| Área                             | Nota | Comentario                   |
| -------------------------------- | ---- | ---------------------------- |
| Harness                          | B    | Scaffold completo            |
| Api / Business / Data / Frontend | B    | Funcional                    |
| Admin auth                       | B    | JWT + admin en DB con BCrypt |
| Tests                            | D    | Pendiente                    |
| CI                               | D    | Pendiente GitHub Actions     |


**Mejoras futuras (no necesarias para la defensa):**

1. Tests unitarios en Business (`ProductoServicio`, `AuthServicio`)
2. Tests de integración API (login + mutaciones + upload)
3. Workflow CI con `make verify`

---

## Referencia rápida — una slide

> **Trabajo Integrador:** harness con spec-driven development + ABM .NET en capas + ecommerce brutalista con JWT admin, imágenes y contraseña BCrypt en SQLite. Frontend React nunca toca la DB. Verificación: `make verify`.

