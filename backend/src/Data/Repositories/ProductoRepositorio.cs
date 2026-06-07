using Data.Entities;
using Microsoft.EntityFrameworkCore;

namespace Data.Repositories;

public class ProductoRepositorio : IProductoRepositorio
{
    private readonly AppDbContext _context;

    public ProductoRepositorio(AppDbContext context)
    {
        _context = context;
    }

    public async Task<IReadOnlyList<Producto>> ListarAsync(CancellationToken cancellationToken = default)
    {
        return await _context.Productos
            .AsNoTracking()
            .OrderBy(producto => producto.Nombre)
            .ToListAsync(cancellationToken);
    }

    public async Task<Producto?> ObtenerPorIdAsync(int id, CancellationToken cancellationToken = default)
    {
        return await _context.Productos.FindAsync([id], cancellationToken);
    }

    public async Task AgregarAsync(Producto producto, CancellationToken cancellationToken = default)
    {
        await _context.Productos.AddAsync(producto, cancellationToken);
    }

    public Task EliminarAsync(Producto producto, CancellationToken cancellationToken = default)
    {
        _context.Productos.Remove(producto);
        return Task.CompletedTask;
    }

    public Task GuardarCambiosAsync(CancellationToken cancellationToken = default)
    {
        return _context.SaveChangesAsync(cancellationToken);
    }
}
