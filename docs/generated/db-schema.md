# Database Schema (Generated)

> Regenerated from EF Core model after scaffold.

## Migrations

| Name | Date | Path |
|------|------|------|
| Initial | 2026-06-07 | `backend/src/Data/Migrations/20260607201422_Initial.cs` |
| AddProductoImagen | 2026-06-07 | `backend/src/Data/Migrations/20260607204122_AddProductoImagen.cs` |
| AddUsuarioAdmin | 2026-06-07 | `backend/src/Data/Migrations/20260607212008_AddUsuarioAdmin.cs` |

## Tables

### Productos

| Column | Type | Nullable | Notes |
|--------|------|----------|-------|
| Id | INTEGER | No | PK, autoincrement |
| Nombre | TEXT(200) | No | Required |
| Descripcion | TEXT(500) | Yes | Short product copy |
| Precio | TEXT (decimal 18,2) | No | SQLite stores decimal as TEXT |
| ImagenUrl | TEXT(500) | Yes | Relative path e.g. `/uploads/productos/{file}` |

### Usuarios

| Column | Type | Nullable | Notes |
|--------|------|----------|-------|
| Id | INTEGER | No | PK, autoincrement |
| Username | TEXT(100) | No | Unique index |
| PasswordHash | TEXT(200) | No | BCrypt hash |
| Role | TEXT(50) | No | e.g. `Admin` |

## DbContext

- **Class:** `Data.AppDbContext`
- **DbSet:** `Productos`, `Usuarios`
- **Database file:** `backend/src/Api/app.db` (via `ContentRootPath`)

## Static files

- **Upload directory:** `backend/src/Api/wwwroot/uploads/productos/`
- **Served at:** `/uploads/productos/*`
