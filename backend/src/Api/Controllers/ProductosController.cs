using Business.Dtos;
using Business.Exceptions;
using Business.Services;
using Microsoft.AspNetCore.Mvc;

namespace Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProductosController : ControllerBase
{
    private readonly IProductoServicio _servicio;

    public ProductosController(IProductoServicio servicio)
    {
        _servicio = servicio;
    }

    [HttpGet]
    [ProducesResponseType(typeof(IEnumerable<ProductoDto>), StatusCodes.Status200OK)]
    public async Task<ActionResult<IEnumerable<ProductoDto>>> Get(CancellationToken cancellationToken)
    {
        var productos = await _servicio.ListarAsync(cancellationToken);
        return Ok(productos);
    }

    [HttpGet("{id:int}")]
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
    [ProducesResponseType(typeof(ProductoDto), StatusCodes.Status201Created)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status400BadRequest)]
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
            return BadRequest(new ProblemDetails
            {
                Title = "Validación fallida",
                Detail = ex.Message,
                Status = StatusCodes.Status400BadRequest
            });
        }
    }

    [HttpPut("{id:int}")]
    [ProducesResponseType(typeof(ProductoDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status400BadRequest)]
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
            return BadRequest(new ProblemDetails
            {
                Title = "Validación fallida",
                Detail = ex.Message,
                Status = StatusCodes.Status400BadRequest
            });
        }
    }

    [HttpDelete("{id:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Delete(int id, CancellationToken cancellationToken)
    {
        try
        {
            await _servicio.EliminarAsync(id, cancellationToken);
            return NoContent();
        }
        catch (ProductoNoEncontradoException)
        {
            return NotFound();
        }
    }
}
