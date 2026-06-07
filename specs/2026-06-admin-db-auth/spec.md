# Spec: DB-backed Admin Auth with Password Hashing

## Problem

Admin login currently compares credentials from `appsettings.json` in plain text. Passwords must be hashed and the admin user persisted in SQLite.

## Scope

- Single seeded admin user in `Usuarios` table
- BCrypt password hashing (one-way, not encryption)
- `Admin:Password` in config used only for bootstrap seed on first startup
- Login validates against DB hash; JWT flow unchanged
- No ASP.NET Identity, no customer accounts

## Out of scope

- Multiple admin CRUD, registration, password reset
- Refresh tokens, httpOnly cookies

## Acceptance criteria

1. Admin user exists in SQLite after startup migrate/seed
2. `POST /api/auth/login` succeeds only when password matches stored BCrypt hash
3. Plain-text password is never persisted in DB
4. Config plain password is only used to create the initial admin if missing
5. Existing JWT-protected endpoints still require `Admin` role
6. `make verify` passes

## Dev credentials (local only)

- Username: `admin`
- Password: `Admin123!` (hashed into DB on first startup from config)
