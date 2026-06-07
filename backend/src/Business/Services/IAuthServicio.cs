using Business.Dtos;

namespace Business.Services;

public interface IAuthServicio
{
    Task<LoginResponseDto?> LoginAsync(LoginRequestDto request, CancellationToken cancellationToken = default);
}
