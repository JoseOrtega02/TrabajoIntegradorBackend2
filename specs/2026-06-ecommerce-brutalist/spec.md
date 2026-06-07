# Spec: Brutalist Ecommerce + Admin Auth + Images

## Problem

The integrador ABM needs a professional storefront UX: brutalist bento-grid catalog, cart/checkout, admin-only product management with JWT, and product image uploads.

## Users

- **Shoppers:** browse catalog, add to cart, complete checkout summary (no payment)
- **Admin:** log in, CRUD products, upload images

## Scope

- Brutalist design system (bento CSS grid, high contrast, thick borders)
- Public routes: `/`, `/producto/:id`, `/carrito`, `/checkout`
- Admin routes: `/admin/login`, `/admin/productos` (JWT protected)
- Backend: JWT seeded admin, `[Authorize]` on mutations, image upload to `wwwroot/uploads/productos/`
- Client-side cart persisted in `localStorage`

## Out of scope

- Payment gateways, customer accounts, order DB persistence, ASP.NET Identity

## Acceptance criteria

1. Storefront displays products in brutalist bento grid with images when available
2. Users can add/remove/update qty in cart and see checkout summary
3. `POST /api/auth/login` returns JWT for valid admin credentials
4. Product POST/PUT/DELETE and image upload return 401 without valid admin JWT
5. `POST /api/productos/{id}/imagen` accepts jpg/png/webp, serves via `/uploads/productos/`
6. Product model includes `Descripcion` and `ImagenUrl`
7. Admin UI supports CRUD + image upload with preview
8. `make verify` passes

## Dev credentials (local only)

- Username: `admin`
- Password: `Admin123!`

Documented in README; override via `appsettings.Development.json`.
