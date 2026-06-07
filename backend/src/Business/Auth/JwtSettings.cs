namespace Business.Auth;

public class JwtSettings
{
    public const string SectionName = "Jwt";

    public string Key { get; set; } = string.Empty;
    public string Issuer { get; set; } = "TrabajoIntegrador";
    public string Audience { get; set; } = "TrabajoIntegrador";
    public int ExpiresMinutes { get; set; } = 480;
}
