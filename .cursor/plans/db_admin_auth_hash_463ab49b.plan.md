---
name: DB Admin Auth Hash
overview: "Today auth does not use the database: credentials live in `appsettings.json` and are compared in plain text. This plan adds a single seeded `Usuario` row in SQLite with a BCrypt password hash, and updates login to validate against that stored hash."
todos:
  - id: spec-adr
    content: Add specs/2026-06-admin-db-auth/spec.md and update ADR 0002 for DB + BCrypt bootstrap
    status: completed
  - id: data-usuario
    content: Create Usuario entity, repository, AppDbContext config, and AddUsuarioAdmin migration
    status: completed
  - id: business-hash
    content: Add BCrypt hasher + refactor AuthServicio to validate against DB PasswordHash
    status: completed
  - id: api-seed-di
    content: Register new services in Program.cs and seed single admin after migrate
    status: completed
  - id: docs-verify
    content: Regenerate db-schema.md, update SECURITY/README, run make verify + manual login smoke test
    status: completed
isProject: false
---

# DB-backed admin auth with password hashing

## Current state (findings)

**No — the auth user is not stored in the database.**

Login reads credentials from config and compares them as plain strings:

```22:28:backend/src/Business/Services/AuthServicio.cs
    public LoginResponseDto? Login(LoginRequestDto request)
    {
        if (!string.Equals(request.Username, _admin.Username, StringComparison.Ordinal) ||
            !string.Equals(request.Password, _admin.Password, StringComparison.Ordinal))
        {
            return null;
        }
```

Dev credentials are in `[backend/src/Api/appsettings.json](backend/src/Api/appsettings.json)`:

```9:12:backend/src/Api/appsettings.json
  "Admin": {
    "Username": "admin",
    "Password": "Admin123!"
  },
```

**No — the password is not encrypted or hashed.** It is stored and compared in plain text.

The DB currently has only `Productos` (`[backend/src/Data/AppDbContext.cs](backend/src/Data/AppDbContext.cs)`, `[docs/generated/db-schema.md](docs/generated/db-schema.md)`). The ADR mentions a “BCrypt-ready pattern” but it was never implemented (`[docs/adr/0002-jwt-admin-auth.md](docs/adr/0002-jwt-admin-auth.md)`).

**Frontend unchanged:** it already POSTs `{ username, password }` to `/api/auth/login`; no client changes needed.

```mermaid
flowchart LR
  subgraph today [Current flow]
    Config["appsettings Admin"]
    AuthSvc["AuthServicio"]
    Config -->|"plain compare"| AuthSvc
    AuthSvc --> JWT[JWT token]
  end

  subgraph target [Target flow]
    Seed["DbSeeder bootstrap"]
    Config2["appsettings Admin seed only"]
    DB["Usuarios table"]
    Hasher["BCrypt hasher"]
    AuthSvc2["AuthServicio"]
    Config2 -->|"hash once on seed"| Seed
    Seed --> DB
    AuthSvc2 -->|"lookup username"| DB
    AuthSvc2 -->|"Verify hash"| Hasher
    AuthSvc2 --> JWT2[JWT token]
  end
```



## Design decisions


| Topic              | Decision                                                                                                                               |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| Scope              | **Single seeded admin** (your choice)                                                                                                  |
| Password handling  | **Hash** with BCrypt (one-way), not encrypt (reversible)                                                                               |
| Identity framework | Still **no ASP.NET Identity** — keep lightweight custom `Usuario` entity                                                               |
| Config role        | `Admin:Password` in config becomes **bootstrap seed only**, not used at login time                                                     |
| Layering           | Follow existing pattern: `Usuario` entity + repository in **Data**, hashing + login logic in **Business**, JWT wiring stays in **Api** |


## Implementation steps

### 1. Spec + ADR update (harness workflow)

Create `[specs/2026-06-admin-db-auth/spec.md](specs/2026-06-admin-db-auth/spec.md)` with acceptance criteria:

1. Admin user exists in SQLite after startup migrate/seed
2. `POST /api/auth/login` succeeds only when password matches stored **hash**
3. Plain-text password is never persisted in DB
4. Config plain password is only used to create the initial admin if missing
5. Existing JWT-protected endpoints still require `Admin` role
6. `make verify` passes

Amend `[docs/adr/0002-jwt-admin-auth.md](docs/adr/0002-jwt-admin-auth.md)` (or add `0003`) to document: admin credentials move from runtime config comparison to DB + BCrypt seed bootstrap.

### 2. Data layer — `Usuario` entity + migration

Add `[backend/src/Data/Entities/Usuario.cs](backend/src/Data/Entities/Usuario.cs)`:

```csharp
public class Usuario
{
    public int Id { get; set; }
    public string Username { get; set; } = string.Empty;
    public string PasswordHash { get; set; } = string.Empty;
    public string Role { get; set; } = "Admin";
}
```

Update `[backend/src/Data/AppDbContext.cs](backend/src/Data/AppDbContext.cs)`:

- Add `DbSet<Usuario> Usuarios`
- Configure unique index on `Username`, required max lengths, required `PasswordHash` and `Role`

Add repository (mirror `[IProductoRepositorio](backend/src/Data/Repositories/IProductoRepositorio.cs)` pattern):

- `[backend/src/Data/Repositories/IUsuarioRepositorio.cs](backend/src/Data/Repositories/IUsuarioRepositorio.cs)` — `ObtenerPorUsernameAsync(string username)`
- `[backend/src/Data/Repositories/UsuarioRepositorio.cs](backend/src/Data/Repositories/UsuarioRepositorio.cs)`

Generate EF migration `AddUsuarioAdmin` and apply on startup (already handled in `[Program.cs](backend/src/Api/Program.cs)`).

Regenerate `[docs/generated/db-schema.md](docs/generated/db-schema.md)` with the new `Usuarios` table.

### 3. Business layer — BCrypt verification

Add package to `[backend/src/Business/Business.csproj](backend/src/Business/Business.csproj)`:

- `BCrypt.Net-Next` (lightweight; avoids pulling in ASP.NET Identity)

Add hashing abstraction in Business:

- `[backend/src/Business/Auth/IPasswordHasher.cs](backend/src/Business/Auth/IPasswordHasher.cs)` — `Hash(string password)`, `Verify(string password, string hash)`
- `[backend/src/Business/Auth/BcryptPasswordHasher.cs](backend/src/Business/Auth/BcryptPasswordHasher.cs)`

Refactor `[backend/src/Business/Services/AuthServicio.cs](backend/src/Business/Services/AuthServicio.cs)`:

- Inject `IUsuarioRepositorio` + `IPasswordHasher` instead of comparing `_admin.Password`
- Login flow:
  1. Load user by username from DB
  2. Return `null` if not found
  3. Verify password against `PasswordHash`
  4. Issue JWT with `ClaimTypes.Name` + `ClaimTypes.Role` from stored user

Keep `[AdminSettings](backend/src/Business/Auth/AdminSettings.cs)` for **seed username/password only** (document in XML comment or rename to `AdminSeedSettings` if clearer).

### 4. Seed bootstrap admin on startup

Extend `[backend/src/Data/Seed/DbSeeder.cs](backend/src/Data/Seed/DbSeeder.cs)` (or add `AuthSeeder` called from it):

- If no `Usuario` with configured admin username exists:
  - Hash `Admin:Password` from config via injected hasher **or** pass precomputed hash from seeder using BCrypt directly in Data (prefer injecting hasher through a small seed helper in Business to avoid duplicating BCrypt in Data — acceptable pattern: call `BcryptPasswordHasher` from seeder since Data already has no Business reference; simplest approach is hash in `DbSeeder` using BCrypt.Net-Next referenced from Data project, **or** move seed orchestration to Api startup block where both DbContext and hasher are available)

**Recommended:** seed admin in `[Program.cs](backend/src/Api/Program.cs)` after migrate, using scoped `IPasswordHasher` + `AppDbContext`, keeping `DbSeeder` focused on products. This avoids adding BCrypt to the Data project.

Pseudo-flow in `Program.cs`:

```csharp
var admin = scope.ServiceProvider.GetRequiredService<IOptions<AdminSettings>>().Value;
var hasher = scope.ServiceProvider.GetRequiredService<IPasswordHasher>();
if (!db.Usuarios.Any(u => u.Username == admin.Username))
{
    db.Usuarios.Add(new Usuario {
        Username = admin.Username,
        PasswordHash = hasher.Hash(admin.Password),
        Role = "Admin"
    });
    db.SaveChanges();
}
DbSeeder.Seed(db); // products unchanged
```

### 5. Api DI wiring

Update `[backend/src/Api/Program.cs](backend/src/Api/Program.cs)`:

- Register `IUsuarioRepositorio` → `UsuarioRepositorio`
- Register `IPasswordHasher` → `BcryptPasswordHasher`

No controller changes expected in `[AuthController.cs](backend/src/Api/Controllers/AuthController.cs)`.

### 6. Security/docs updates

Update `[docs/SECURITY.md](docs/SECURITY.md)`:

- Document that admin password is BCrypt-hashed in DB
- Clarify `Admin:Password` is bootstrap-only for local/dev seed
- Remind to override via user secrets before deployment

Update `[README.md](README.md)` dev credentials section: same username/password for first run, but note they are hashed into DB on startup.

### 7. Verification

Run `make verify` after implementation.

Manual smoke test:

1. Delete `backend/src/Api/app.db` (or use fresh DB) → start API → confirm `Usuarios` row created
2. Login with `admin` / `Admin123!` → 200 + JWT
3. Login with wrong password → 401
4. Inspect SQLite: `PasswordHash` starts with `$2a$` / `$2b$` (BCrypt), not plain text
5. Admin product mutation still works with Bearer token

## Files touched (summary)


| Area      | Files                                                                                                                                    |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Spec/docs | `specs/2026-06-admin-db-auth/spec.md`, `docs/adr/0002-jwt-admin-auth.md`, `docs/SECURITY.md`, `docs/generated/db-schema.md`, `README.md` |
| Data      | `Entities/Usuario.cs`, `AppDbContext.cs`, `Repositories/IUsuarioRepositorio.cs`, `Repositories/UsuarioRepositorio.cs`, new migration     |
| Business  | `Auth/IPasswordHasher.cs`, `Auth/BcryptPasswordHasher.cs`, `Services/AuthServicio.cs`, `Business.csproj`                                 |
| Api       | `Program.cs`                                                                                                                             |


## Out of scope (unchanged)

- Customer accounts, registration, password reset
- ASP.NET Identity
- Refresh tokens / httpOnly cookies
- Multiple admin CRUD UI

