using Data.Entities;

namespace Data.Repositories;

public interface IUsuarioRepositorio
{
    Task<Usuario?> ObtenerPorUsernameAsync(string username, CancellationToken cancellationToken = default);
}
