namespace Business.Dtos;

public record ProductoDto(
    int Id,
    string Nombre,
    string? Descripcion,
    decimal Precio,
    string? ImagenUrl);

public record CrearProductoDto(string Nombre, string? Descripcion, decimal Precio);

public record ActualizarProductoDto(string Nombre, string? Descripcion, decimal Precio);

public record LoginRequestDto(string Username, string Password);

public record LoginResponseDto(string Token, DateTime ExpiresAt);
