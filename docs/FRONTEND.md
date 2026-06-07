# Frontend Conventions (Planned)

React + TypeScript + Vite SPA. Scaffold pending; conventions apply once `frontend/` exists.

## Stack

- **Build**: Vite
- **UI**: React 18+ with TypeScript
- **Routing**: React Router (when needed)
- **API client**: `fetch` or thin wrapper; base URL from `import.meta.env.VITE_API_URL`

## Structure (planned)

```
frontend/
  src/
    api/          # API client functions
    components/   # Reusable UI components
    pages/        # Route-level pages
    hooks/        # Custom hooks
    types/        # Shared TypeScript types (mirror API DTOs)
    App.tsx
    main.tsx
  public/
  index.html
  vite.config.ts
  package.json
```

## Rules

- No direct database access from the frontend.
- All data flows through the .NET API.
- Keep components small; extract hooks for data fetching logic.
- Co-locate component-specific styles or use CSS modules / Tailwind (decide in first frontend spec).
- Handle loading and error states for every API call.

## Development

```bash
cd frontend && npm install && npm run dev
```

API URL defaults to `http://localhost:5xxx` (match API launchSettings when scaffolded).

## Reference

See @docs/references/react-vite-llms.txt for Vite and React patterns.
