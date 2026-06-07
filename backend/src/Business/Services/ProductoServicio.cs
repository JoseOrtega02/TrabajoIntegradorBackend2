using Business.Dtos;
using Business.Exceptions;
using Data.Entities;
using Data.Repositories;

namespace Business.Services;

public class ProductoServicio : IProductoServicio
{
    private readonly IProductoRepositorio _repositorio;

    public ProductoServicio(IProductoRepositorio repositorio)
    {
        _repositorio = repositorio;
    }

    public async Task<IReadOnlyList<ProductoDto>> ListarAsync(CancellationToken cancellationToken = default)
    {
        var productos = await _repositorio.ListarAsync(cancellationToken);
        return productos.Select(MapToDto).ToList();
    }

    public async Task<ProductoDto> ObtenerPorIdAsync(int id, CancellationToken cancellationToken = default)
    {
        var producto = await _repositorio.ObtenerPorIdAsync(id, cancellationToken);
        if (producto is null)
        {
            throw new ProductoNoEncontradoException(id);
        }

        return MapToDto(producto);
    }

    public async Task<ProductoDto> CrearAsync(CrearProductoDto dto, CancellationToken cancellationToken = default)
    {
        Validar(dto.Nombre, dto.Precio, dto.Descripcion);

        var producto = new Producto
        {
            Nombre = dto.Nombre.Trim(),
            Descripcion = string.IsNullOrWhiteSpace(dto.Descripcion) ? null : dto.Descripcion.Trim(),
            Precio = dto.Precio
        };

        await _repositorio.AgregarAsync(producto, cancellationToken);
        await _repositorio.GuardarCambiosAsync(cancellationToken);

        return MapToDto(producto);
    }

    public async Task<ProductoDto> ActualizarAsync(
        int id,
        ActualizarProductoDto dto,
        CancellationToken cancellationToken = default)
    {
        Validar(dto.Nombre, dto.Precio, dto.Descripcion);

        var producto = await _repositorio.ObtenerPorIdAsync(id, cancellationToken);
        if (producto is null)
        {
            throw new ProductoNoEncontradoException(id);
        }

        producto.Nombre = dto.Nombre.Trim();
        producto.Descripcion = string.IsNullOrWhiteSpace(dto.Descripcion) ? null : dto.Descripcion.Trim();
        producto.Precio = dto.Precio;

        await _repositorio.GuardarCambiosAsync(cancellationToken);

        return MapToDto(producto);
    }

    public async Task<ProductoDto> ActualizarImagenAsync(
        int id,
        string imagenUrl,
        CancellationToken cancellationToken = default)
    {
        var producto = await _repositorio.ObtenerPorIdAsync(id, cancellationToken);
        if (producto is null)
        {
            throw new ProductoNoEncontradoException(id);
        }

        producto.ImagenUrl = imagenUrl;
        await _repositorio.GuardarCambiosAsync(cancellationToken);

        return MapToDto(producto);
    }

    public async Task EliminarAsync(int id, CancellationToken cancellationToken = default)
    {
        var producto = await _repositorio.ObtenerPorIdAsync(id, cancellationToken);
        if (producto is null)
        {
            throw new ProductoNoEncontradoException(id);
        }

        await _repositorio.EliminarAsync(producto, cancellationToken);
        await _repositorio.GuardarCambiosAsync(cancellationToken);
    }

    private static ProductoDto MapToDto(Producto producto)
    {
        return new ProductoDto(
            producto.Id,
            producto.Nombre,
            producto.Descripcion,
            producto.Precio,
            producto.ImagenUrl);
    }

    private static void Validar(string nombre, decimal precio, string? descripcion)
    {
        if (string.IsNullOrWhiteSpace(nombre))
        {
            throw new ValidacionException("El nombre es obligatorio.");
        }

        if (precio <= 0)
        {
            throw new ValidacionException("El precio debe ser mayor a cero.");
        }

        if (descripcion?.Length > 500)
        {
            throw new ValidacionException("La descripción no puede superar 500 caracteres.");
        }
    }
}
