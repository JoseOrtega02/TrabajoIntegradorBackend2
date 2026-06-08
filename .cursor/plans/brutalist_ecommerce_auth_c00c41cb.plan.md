---
name: Brutalist Ecommerce Auth
overview: Extend the Producto app into a brutalist bento-grid storefront with client-side cart/checkout, JWT-protected admin CRUD with image upload, and backend auth/static file support—following harness workflow (new spec, ADR, verify).
todos:
  - id: spec-adr
    content: Create specs/2026-06-ecommerce-brutalist/ (spec, plan, tasks) and ADR 0002 for JWT admin auth
    status: completed
  - id: backend-model-auth
    content: Extend Producto (Descripcion, ImagenUrl), JWT auth service + AuthController, protect mutations
    status: completed
  - id: backend-upload-static
    content: Add image upload endpoint, wwwroot/static files, EF migration, optional seed products
    status: completed
  - id: frontend-design-routing
    content: Add react-router, brutalist design tokens, Shell layout, bento StorePage + ProductDetail
    status: completed
  - id: frontend-cart-checkout
    content: Implement CartContext, CartPage, CheckoutPage with localStorage persistence
    status: completed
  - id: frontend-admin-auth
    content: AuthContext, AdminLoginPage, ProtectedRoute, refactor admin CRUD with image upload
    status: completed
  - id: docs-verify
    content: Update db-schema, QUALITY_SCORE, product-specs index; run make verify
    status: completed
isProject: false
---

# Brutalist ecommerce + admin auth + images

## Scope (confirmed)

- **Storefront:** public catalog in brutalist bento grid + cart + basic checkout summary (no payment gateway)
- **Admin:** JWT login with **one seeded admin** (credentials in server config, not in frontend)
- **Images:** upload on product create/edit, served as static files from API
- **Style:** brutalist — thick borders, high contrast, monospace/display typography, asymmetric **bento box** CSS grid

## Architecture overview

```mermaid
flowchart TB
  subgraph public [Public routes]
    Home["/ bento catalog"]
    Cart["/carrito"]
    Checkout["/checkout"]
  end
  subgraph admin [Protected admin]
    Login["/admin/login"]
    Admin["/admin/productos"]
  end
  subgraph backend [Backend]
    API["/api/productos GET public"]
    Mutations["POST PUT DELETE + upload auth"]
    Auth["POST /api/auth/login JWT"]
    Static["/uploads/* static files"]
  end
  Home -->|GET| API
  Cart -->|localStorage| Home
  Login -->|JWT| Auth
  Admin -->|Bearer token| Mutations
  Admin -->|multipart| Static
  Home --> Static
```



---

## Harness workflow (required first)

Create `[specs/2026-06-ecommerce-brutalist/spec.md](specs/2026-06-ecommerce-brutalist/spec.md)` with acceptance criteria, plus `plan.md` and `tasks.md`.

Add ADR `[docs/adr/0002-jwt-admin-auth.md](docs/adr/0002-jwt-admin-auth.md)` per `[docs/SECURITY.md](docs/SECURITY.md)` — document JWT + seeded admin rationale (facultad scope, no customer accounts).

Update `[docs/product-specs/index.md](docs/product-specs/index.md)` and `[docs/generated/db-schema.md](docs/generated/db-schema.md)` after model changes.

---

## Backend changes

### 1. Extend Producto model

Files: `[backend/src/Data/Entities/Producto.cs](backend/src/Data/Entities/Producto.cs)`, DTOs in `[backend/src/Business/Dtos/ProductoDto.cs](backend/src/Business/Dtos/ProductoDto.cs)`, `[ProductoServicio](backend/src/Business/Services/ProductoServicio.cs)`, migration `AddProductoImagen`.

New fields:


| Field         | Type    | Notes                                              |
| ------------- | ------- | -------------------------------------------------- |
| `Descripcion` | string? | Short copy for bento cards (max 500)               |
| `ImagenUrl`   | string? | Relative path e.g. `/uploads/productos/{guid}.jpg` |


Public GET unchanged; mutations require auth.

### 2. JWT auth (seeded admin)

New in **Business** + **Api**:


| Piece      | Path                                                         |
| ---------- | ------------------------------------------------------------ |
| Options    | `Business/Auth/JwtSettings.cs`                               |
| Service    | `Business/Services/IAuthServicio.cs`, `AuthServicio.cs`      |
| Controller | `Api/Controllers/AuthController.cs` → `POST /api/auth/login` |
| DTOs       | `LoginRequest`, `LoginResponse` (token + expiry)             |


**Config** in `[backend/src/Api/appsettings.json](backend/src/Api/appsettings.json)` + Development override:

```json
"Admin": { "Username": "admin", "Password": "..." },
"Jwt": { "Key": "...", "Issuer": "TrabajoIntegrador", "Audience": "TrabajoIntegrador", "ExpiresMinutes": 480 }
```

- Password verified with **BCrypt** hash stored in config (document default dev credentials in spec/README, never commit production secrets)
- Package: `Microsoft.AspNetCore.Authentication.JwtBearer`
- `[Program.cs](backend/src/Api/Program.cs)`: `AddAuthentication().AddJwtBearer(...)`, `UseAuthentication()`, `UseAuthorization()`

**Protect mutations** on `[ProductosController](backend/src/Api/Controllers/ProductosController.cs)`:

- `[AllowAnonymous]` on GET list / GET by id
- `[Authorize(Roles = "Admin")]` on POST, PUT, DELETE

Add new endpoint:

- `POST /api/productos/{id}/imagen` — `[Authorize]`, accepts `IFormFile`, validates jpg/png/webp, max ~5MB, saves to `wwwroot/uploads/productos/`, updates `ImagenUrl`, deletes previous file if any

### 3. Static files + upload pipeline

In `[Program.cs](backend/src/Api/Program.cs)`:

- Ensure `wwwroot/uploads/productos/` exists at startup
- `app.UseStaticFiles()` before `MapControllers`
- Configure `FormOptions` / `RequestSizeLimit` for uploads

Add `wwwroot/.gitkeep` or placeholder; ignore uploaded binaries via existing `*.db`-style rules if needed (uploads folder tracked empty only).

### 4. Optional seed data

On first run (or migration seed), insert 4–6 sample products with placeholder images so the bento grid looks populated in demos.

---

## Frontend changes

### 1. Dependencies and routing

Add `react-router-dom` to `[frontend/package.json](frontend/package.json)`.

Restructure `[frontend/src/App.tsx](frontend/src/App.tsx)`:


| Route              | Page                                        | Access       |
| ------------------ | ------------------------------------------- | ------------ |
| `/`                | `StorePage` — bento catalog                 | Public       |
| `/producto/:id`    | `ProductDetailPage`                         | Public       |
| `/carrito`         | `CartPage`                                  | Public       |
| `/checkout`        | `CheckoutPage` — order summary              | Public       |
| `/admin/login`     | `AdminLoginPage`                            | Public       |
| `/admin/productos` | `AdminProductsPage` (refactor current CRUD) | JWT required |


Shared layout: `[frontend/src/components/layout/Shell.tsx](frontend/src/components/layout/Shell.tsx)` — brutalist header, nav links, cart badge.

### 2. Brutalist design system

New `[frontend/src/styles/brutalist.css](frontend/src/styles/brutalist.css)` tokens:

- Colors: black `#000`, off-white `#f4f0e8`, accent `#ff4d00` or electric yellow
- Typography: system monospace for labels, heavy sans for headings (`font-weight: 800`, uppercase)
- Components: 3–4px solid borders, zero/minimal radius, hard box-shadow offsets (`4px 4px 0 #000`)
- No UI library — pure CSS to match existing approach

### 3. Bento grid catalog

`[frontend/src/components/store/BentoGrid.tsx](frontend/src/components/store/BentoGrid.tsx)` + `[ProductCard.tsx](frontend/src/components/store/ProductCard.tsx)`:

- CSS Grid with `grid-template-columns: repeat(12, 1fr)` and varied `grid-column` spans per card index (pattern: hero 8-col, side 4-col, rows of 3+3+6, etc.)
- Each card: image (or placeholder block), name, price, “Agregar al carrito”
- `[StorePage.tsx](frontend/src/pages/StorePage.tsx)` fetches `listarProductos()` and renders grid

### 4. Cart + checkout (client-side)

`[frontend/src/context/CartContext.tsx](frontend/src/context/CartContext.tsx)`:

- State: `{ productoId, nombre, precio, imagenUrl, quantity }[]`
- Persist to `localStorage`
- Actions: add, remove, update qty, clear, total

`[CartPage.tsx](frontend/src/pages/CartPage.tsx)`: line items, qty controls, subtotal.

`[CheckoutPage.tsx](frontend/src/pages/CheckoutPage.tsx)`: summary + fake “Confirmar pedido” → success state (no payment API). Brutalist confirmation panel.

### 5. Admin auth + protected routes

`[frontend/src/context/AuthContext.tsx](frontend/src/context/AuthContext.tsx)`:

- Store JWT in `sessionStorage`
- `login(username, password)` → `POST /api/auth/login`
- `logout()`, `isAuthenticated`, attach `Authorization: Bearer` in admin API calls

`[frontend/src/api/client.ts](frontend/src/api/client.ts)`: shared `fetch` wrapper with optional auth header.

`[frontend/src/components/auth/ProtectedRoute.tsx](frontend/src/components/auth/ProtectedRoute.tsx)`: redirect to `/admin/login` if no token.

Refactor `[frontend/src/api/productos.ts](frontend/src/api/productos.ts)`: mutations use auth header; add `subirImagen(id, file)` via `FormData`.

### 6. Admin product management with images

Refactor `[ProductosPage.tsx](frontend/src/pages/ProductosPage.tsx)` → `AdminProductsPage.tsx`:

- Same CRUD + **descripcion** field
- File input with preview before upload
- Flow: create product → upload image (or combined multipart if simpler)
- Show thumbnail in admin list
- Redirect to login on 401

Remove or repurpose old public-facing ABM header text.

### 7. Types and env

Update `[frontend/src/types/producto.ts](frontend/src/types/producto.ts)`: `descripcion`, `imagenUrl`.

`[frontend/.env.example](frontend/.env.example)`: unchanged `VITE_API_URL`; document that admin credentials are **not** in frontend env.

---

## API summary (after)


| Endpoint                          | Auth      | Purpose      |
| --------------------------------- | --------- | ------------ |
| GET `/api/productos`              | No        | Catalog      |
| GET `/api/productos/{id}`         | No        | Detail       |
| POST `/api/auth/login`            | No        | Admin JWT    |
| POST/PUT/DELETE `/api/productos`* | Admin JWT | CRUD         |
| POST `/api/productos/{id}/imagen` | Admin JWT | Upload       |
| GET `/uploads/productos/*`        | No        | Serve images |


---

## Verification

- `make verify` (build backend + frontend)
- Manual demo path:
  1. Browse bento storefront, add items to cart, checkout summary
  2. `/admin/login` with seeded admin
  3. Create/edit product + upload image; confirm image on storefront
  4. Confirm public user cannot POST without token (401)

Update `[docs/QUALITY_SCORE.md](docs/QUALITY_SCORE.md)` and `[specs/2026-06-trabajo-integrador/presentation-notes.md](specs/2026-06-trabajo-integrador/presentation-notes.md)` with a short “Phase 2” section for the presentation.

---

## Out of scope (explicit)

- Payment processing (Stripe, Mercado Pago)
- Customer registration / order persistence in DB
- ASP.NET Identity full stack
- Image CDN / cloud storage

---

## Key files to touch


| Area           | Files                                                                    |
| -------------- | ------------------------------------------------------------------------ |
| Spec           | `specs/2026-06-ecommerce-brutalist/*`                                    |
| ADR            | `docs/adr/0002-jwt-admin-auth.md`                                        |
| Backend auth   | `AuthController`, `AuthServicio`, `Program.cs`, `appsettings*.json`      |
| Backend data   | `Producto.cs`, DTOs, migration, `ProductosController` upload action      |
| Frontend UI    | `StorePage`, `BentoGrid`, `ProductCard`, `brutalist.css`, layout `Shell` |
| Frontend cart  | `CartContext`, `CartPage`, `CheckoutPage`                                |
| Frontend admin | `AuthContext`, `AdminLoginPage`, `AdminProductsPage`, `ProtectedRoute`   |


