# Database Schema (Generated)

> Regenerated from EF Core model after scaffold.

## Migration

- **Name:** `Initial`
- **Date:** 2026-06-07
- **Path:** `backend/src/Data/Migrations/20260607201422_Initial.cs`

## Tables

### Productos

| Column | Type | Nullable | Notes |
|--------|------|----------|-------|
| Id | INTEGER | No | PK, autoincrement |
| Nombre | TEXT(200) | No | Required |
| Precio | TEXT (decimal 18,2) | No | SQLite stores decimal as TEXT |

## DbContext

- **Class:** `Data.AppDbContext`
- **DbSet:** `Productos`
- **Database file:** `backend/src/Api/app.db` (via `ContentRootPath`)
