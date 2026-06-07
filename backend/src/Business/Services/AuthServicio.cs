using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Business.Auth;
using Business.Dtos;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;

namespace Business.Services;

public class AuthServicio : IAuthServicio
{
    private readonly AdminSettings _admin;
    private readonly JwtSettings _jwt;

    public AuthServicio(IOptions<AdminSettings> admin, IOptions<JwtSettings> jwt)
    {
        _admin = admin.Value;
        _jwt = jwt.Value;
    }

    public LoginResponseDto? Login(LoginRequestDto request)
    {
        if (!string.Equals(request.Username, _admin.Username, StringComparison.Ordinal) ||
            !string.Equals(request.Password, _admin.Password, StringComparison.Ordinal))
        {
            return null;
        }

        var expiresAt = DateTime.UtcNow.AddMinutes(_jwt.ExpiresMinutes);
        var token = GenerateToken(expiresAt);
        return new LoginResponseDto(token, expiresAt);
    }

    private string GenerateToken(DateTime expiresAt)
    {
        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_jwt.Key));
        var credentials = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

        var claims = new[]
        {
            new Claim(ClaimTypes.Name, _admin.Username),
            new Claim(ClaimTypes.Role, "Admin")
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
