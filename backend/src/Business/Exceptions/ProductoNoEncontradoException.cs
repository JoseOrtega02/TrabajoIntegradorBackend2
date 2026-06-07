namespace Business.Exceptions;

public class ProductoNoEncontradoException : Exception
{
    public ProductoNoEncontradoException(int id)
        : base($"Producto con id {id} no encontrado.")
    {
        Id = id;
    }

    public int Id { get; }
}
