# Style Guide

Conventions for C# backend and TypeScript frontend.

## C# / .NET

- Target `net10.0`; enable nullable reference types.
- One public type per file; file name matches type name.
- Interfaces prefixed with `I` (e.g., `IProductoServicio`).
- Async methods suffixed with `Async` when returning `Task`.
- Use `PascalCase` for public members; `_camelCase` for private fields.
- Prefer explicit types over `var` when type is not obvious from RHS.
- Keep files under ~300 lines; split when larger.

### Formatting

- Run `dotnet format` before commit (`make fmt` or `make lint`).
- Use file-scoped namespaces.

## TypeScript / React

- Prefer functional components and hooks.
- Use `PascalCase` for components; `camelCase` for functions and variables.
- Prefer named exports for components; default export only for `App.tsx` / pages if needed.
- Strict TypeScript (`"strict": true` in tsconfig).
- Avoid `any`; use `unknown` and narrow.

## Naming

- API routes: plural nouns (`/api/productos`).
- Database tables: match entity names (EF convention) unless spec says otherwise.
- Spec folders: `YYYY-MM-kebab-case` (e.g., `2026-06-user-auth`).

## Comments

- Code should be self-explanatory.
- Comments only for non-obvious business rules or external constraints.
- Do not comment obvious code.

## Git

- Imperative commit messages: "Add product CRUD API", not "Added".
- Small, focused commits when possible.
