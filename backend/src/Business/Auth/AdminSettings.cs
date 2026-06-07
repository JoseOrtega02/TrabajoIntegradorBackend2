namespace Business.Auth;

public class AdminSettings
{
    public const string SectionName = "Admin";

    public string Username { get; set; } = "admin";
    public string Password { get; set; } = string.Empty;
}
