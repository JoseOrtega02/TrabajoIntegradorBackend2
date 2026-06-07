using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Business.Auth;
using Business.Dtos;
using Data.Repositories;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;

namespace Business.Services;

public class AuthServicio : IAuthServicio
{
    private readonly IUsuarioRepositorio _usuarioRepositorio;
    private readonly IPasswordHasher _passwordHasher;
    private readonly JwtSettings _jwt;

    public AuthServicio(
        IUsuarioRepositorio usuarioRepositorio,
        IPasswordHasher passwordHasher,
        IOptions<JwtSettings> jwt)
    {
        _usuarioRepositorio = usuarioRepositorio;
        _passwordHasher = passwordHasher;
        _jwt = jwt.Value;
    }

    public async Task<LoginResponseDto?> LoginAsync(LoginRequestDto request, CancellationToken cancellationToken = default)
    {
        var usuario = await _usuarioRepositorio.ObtenerPorUsernameAsync(request.Username, cancellationToken);
        if (usuario is null || !_passwordHasher.Verify(request.Password, usuario.PasswordHash))
        {
            return null;
        }

        var expiresAt = DateTime.UtcNow.AddMinutes(_jwt.ExpiresMinutes);
        var token = GenerateToken(usuario.Username, usuario.Role, expiresAt);
        return new LoginResponseDto(token, expiresAt);
    }

    private string GenerateToken(string username, string role, DateTime expiresAt)
    {
        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_jwt.Key));
        var credentials = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

        var claims = new[]
        {
            new Claim(ClaimTypes.Name, username),
            new Claim(ClaimTypes.Role, role)
        };

        var token = new JwtSecurityToken(
            issuer: _jwt.Issuer,
            audience: _jwt.Audience,
            claims: claims,
            expires: expiresAt,
            signingCredentials: credentials);

        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}
