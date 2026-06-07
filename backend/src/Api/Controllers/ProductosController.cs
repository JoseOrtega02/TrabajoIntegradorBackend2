using Business.Dtos;
using Business.Exceptions;
using Business.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProductosController : ControllerBase
{
    private static readonly HashSet<string> AllowedContentTypes = new(StringComparer.OrdinalIgnoreCase)
    {
        "image/jpeg",
        "image/png",
        "image/webp"
    };

    private readonly IProductoServicio _servicio;
    private readonly IWebHostEnvironment _environment;

    public ProductosController(IProductoServicio servicio, IWebHostEnvironment environment)
    {
        _servicio = servicio;
        _environment = environment;
    }

    [HttpGet]
    [AllowAnonymous]
    [ProducesResponseType(typeof(IEnumerable<ProductoDto>), StatusCodes.Status200OK)]
    public async Task<ActionResult<IEnumerable<ProductoDto>>> Get(CancellationToken cancellationToken)
    {
        var productos = await _servicio.ListarAsync(cancellationToken);
        return Ok(productos);
    }

    [HttpGet("{id:int}")]
    [AllowAnonymous]
    [ProducesResponseType(typeof(ProductoDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ProductoDto>> GetById(int id, CancellationToken cancellationToken)
    {
        try
        {
            var producto = await _servicio.ObtenerPorIdAsync(id, cancellationToken);
            return Ok(producto);
        }
        catch (ProductoNoEncontradoException)
        {
            return NotFound();
        }
    }

    [HttpPost]
    [Authorize(Roles = "Admin")]
    [ProducesResponseType(typeof(ProductoDto), StatusCodes.Status201Created)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    public async Task<ActionResult<ProductoDto>> Post(
        [FromBody] CrearProductoDto dto,
        CancellationToken cancellationToken)
    {
        try
        {
            var producto = await _servicio.CrearAsync(dto, cancellationToken);
            return CreatedAtAction(nameof(GetById), new { id = producto.Id }, producto);
        }
        catch (ValidacionException ex)
        {
            return BadRequest(ValidationProblem(ex.Message));
        }
    }

    [HttpPut("{id:int}")]
    [Authorize(Roles = "Admin")]
    [ProducesResponseType(typeof(ProductoDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    public async Task<ActionResult<ProductoDto>> Put(
        int id,
        [FromBody] ActualizarProductoDto dto,
        CancellationToken cancellationToken)
    {
        try
        {
            var producto = await _servicio.ActualizarAsync(id, dto, cancellationToken);
            return Ok(producto);
        }
        catch (ProductoNoEncontradoException)
        {
            return NotFound();
        }
        catch (ValidacionException ex)
        {
            return BadRequest(ValidationProblem(ex.Message));
        }
    }

    [HttpDelete("{id:int}")]
    [Authorize(Roles = "Admin")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    public async Task<IActionResult> Delete(int id, CancellationToken cancellationToken)
    {
        try
        {
            var producto = await _servicio.ObtenerPorIdAsync(id, cancellationToken);
            await _servicio.EliminarAsync(id, cancellationToken);
            DeleteImageFile(producto.ImagenUrl);
            return NoContent();
        }
        catch (ProductoNoEncontradoException)
        {
            return NotFound();
        }
    }

    [HttpPost("{id:int}/imagen")]
    [Authorize(Roles = "Admin")]
    [RequestSizeLimit(5 * 1024 * 1024)]
    [ProducesResponseType(typeof(ProductoDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    public async Task<ActionResult<ProductoDto>> UploadImagen(
        int id,
        IFormFile archivo,
        CancellationToken cancellationToken)
    {
        if (archivo.Length == 0)
        {
            return BadRequest(ValidationProblem("El archivo está vacío."));
        }

        if (!AllowedContentTypes.Contains(archivo.ContentType))
        {
            return BadRequest(ValidationProblem("Formato no permitido. Usá JPG, PNG o WEBP."));
        }

        try
        {
            var productoActual = await _servicio.ObtenerPorIdAsync(id, cancellationToken);
            var extension = Path.GetExtension(archivo.FileName);
            if (string.IsNullOrWhiteSpace(extension))
            {
                extension = archivo.ContentType switch
                {
                    "image/png" => ".png",
                    "image/webp" => ".webp",
                    _ => ".jpg"
                };
            }

            var uploadsDir = Path.Combine(_environment.WebRootPath, "uploads", "productos");
            Directory.CreateDirectory(uploadsDir);

            var fileName = $"{Guid.NewGuid():N}{extension.ToLowerInvariant()}";
            var physicalPath = Path.Combine(uploadsDir, fileName);
            await using (var stream = System.IO.File.Create(physicalPath))
            {
                await archivo.CopyToAsync(stream, cancellationToken);
            }

            DeleteImageFile(productoActual.ImagenUrl);

            var imagenUrl = $"/uploads/productos/{fileName}";
            var producto = await _servicio.ActualizarImagenAsync(id, imagenUrl, cancellationToken);
            return Ok(producto);
        }
        catch (ProductoNoEncontradoException)
        {
            return NotFound();
        }
    }

    private void DeleteImageFile(string? imagenUrl)
    {
        if (string.IsNullOrWhiteSpace(imagenUrl))
        {
            return;
        }

        var relativePath = imagenUrl.TrimStart('/').Replace('/', Path.DirectorySeparatorChar);
        var physicalPath = Path.Combine(_environment.WebRootPath, relativePath);
        if (System.IO.File.Exists(physicalPath))
        {
            System.IO.File.Delete(physicalPath);
        }
    }

    private ProblemDetails ValidationProblem(string detail)
    {
        return new ProblemDetails
        {
            Title = "Validación fallida",
            Detail = detail,
            Status = StatusCodes.Status400BadRequest
        };
    }
}
