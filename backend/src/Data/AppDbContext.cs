using Data.Entities;
using Microsoft.EntityFrameworkCore;

namespace Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<Producto> Productos => Set<Producto>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Producto>(entity =>
        {
            entity.HasKey(producto => producto.Id);
            entity.Property(producto => producto.Nombre).IsRequired().HasMaxLength(200);
            entity.Property(producto => producto.Descripcion).HasMaxLength(500);
            entity.Property(producto => producto.ImagenUrl).HasMaxLength(500);
            entity.Property(producto => producto.Precio).HasPrecision(18, 2);
        });
    }
}
