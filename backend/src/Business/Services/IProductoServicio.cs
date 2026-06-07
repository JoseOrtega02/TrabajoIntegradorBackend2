using Business.Dtos;

namespace Business.Services;

public interface IProductoServicio
{
    Task<IReadOnlyList<ProductoDto>> ListarAsync(CancellationToken cancellationToken = default);
    Task<ProductoDto> ObtenerPorIdAsync(int id, CancellationToken cancellationToken = default);
    Task<ProductoDto> CrearAsync(CrearProductoDto dto, CancellationToken cancellationToken = default);
    Task<ProductoDto> ActualizarAsync(int id, ActualizarProductoDto dto, CancellationToken cancellationToken = default);
    Task<ProductoDto> ActualizarImagenAsync(int id, string imagenUrl, CancellationToken cancellationToken = default);
    Task EliminarAsync(int id, CancellationToken cancellationToken = default);
}
