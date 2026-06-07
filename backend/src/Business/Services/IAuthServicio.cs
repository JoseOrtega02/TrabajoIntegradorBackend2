using Business.Dtos;

namespace Business.Services;

public interface IAuthServicio
{
    LoginResponseDto? Login(LoginRequestDto request);
}
