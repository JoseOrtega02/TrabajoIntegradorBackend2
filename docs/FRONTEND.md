# Frontend Conventions

React + TypeScript + Vite SPA with React Router. Brutalist design system in `src/styles/brutalist.css`.

## Stack

- **Build**: Vite
- **UI**: React 19 + TypeScript
- **Routing**: React Router (`react-router-dom`)
- **API client**: `fetch` via `src/api/client.ts`; base URL from `VITE_API_URL`
- **State**: React Context (`CartContext`, `AuthContext`); cart persisted in `localStorage`, JWT in `sessionStorage`

## Structure

```
frontend/
  src/
    api/              # client.ts, config.ts, auth.ts, productos.ts
    components/
      auth/           # ProtectedRoute
      layout/         # Shell (header, nav, cart badge)
      store/          # BentoGrid, ProductCard
    context/          # CartContext, AuthContext
    pages/            # Store, detail, cart, checkout, admin
    styles/           # brutalist.css (design tokens)
    types/            # producto.ts, cart.ts
    App.tsx           # Router setup
    main.tsx
  .env.development    # VITE_API_URL (gitignored)
  .env.example
```

## Routes

| Path | Page | Auth |
|------|------|------|
| `/` | StorePage (bento catalog) | Public |
| `/producto/:id` | ProductDetailPage | Public |
| `/carrito` | CartPage | Public |
| `/checkout` | CheckoutPage | Public |
| `/admin/login` | AdminLoginPage | Public |
| `/admin/productos` | AdminProductsPage | JWT required |

## Rules

- No direct database access from the frontend.
- All data flows through the .NET API.
- Admin mutations attach `Authorization: Bearer` from `AuthContext`.
- Product images use full URL: `VITE_API_URL` + `imagenUrl` (see `api/config.ts` → `resolveImageUrl`).
- Handle loading and error states for every API call.

## Styling

- Brutalist tokens: thick borders, hard shadows, high contrast, uppercase headings.
- Bento grid: 12-column CSS grid with variable spans per card index.
- No UI library; plain CSS files co-located with components where needed.

## Development

```bash
cd frontend && npm install && npm run dev
```

Copy `.env.example` to `.env.development` if needed. API defaults to `http://localhost:5005`.

Admin credentials are **server-side only** — never put them in `VITE_*` env vars.

## Reference

See @docs/references/react-vite-llms.txt for Vite and React patterns. Feature spec: @specs/2026-06-ecommerce-brutalist/spec.md
