using Data.Entities;

namespace Data.Repositories;

public interface IProductoRepositorio
{
    Task<IReadOnlyList<Producto>> ListarAsync(CancellationToken cancellationToken = default);
    Task<Producto?> ObtenerPorIdAsync(int id, CancellationToken cancellationToken = default);
    Task AgregarAsync(Producto producto, CancellationToken cancellationToken = default);
    Task EliminarAsync(Producto producto, CancellationToken cancellationToken = default);
    Task GuardarCambiosAsync(CancellationToken cancellationToken = default);
}
