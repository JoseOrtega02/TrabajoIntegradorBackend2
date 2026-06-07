namespace Business.Auth;

/// <summary>
/// Bootstrap credentials for seeding the initial admin user. Not used at login time.
/// </summary>
public class AdminSettings
{
    public const string SectionName = "Admin";

    public string Username { get; set; } = "admin";
    public string Password { get; set; } = string.Empty;
}
