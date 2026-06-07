namespace Business.Dtos;

public record ProductoDto(int Id, string Nombre, decimal Precio);

public record CrearProductoDto(string Nombre, decimal Precio);

public record ActualizarProductoDto(string Nombre, decimal Precio);
