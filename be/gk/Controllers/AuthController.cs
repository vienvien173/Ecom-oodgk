using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using gk.Data;
using gk.Models;
using System.Security.Cryptography;

namespace gk.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IConfiguration _cfg;

        public AuthController(AppDbContext context, IConfiguration cfg)
        {
            _context = context;
            _cfg = cfg;
        }

        // ============================ DTO ============================
        public class RegisterRequest
        {
            public string FullName { get; set; } = string.Empty;
            public string Email { get; set; } = string.Empty;
            public string Password { get; set; } = string.Empty;
            public string? PhoneNumber { get; set; }
            public string? Address { get; set; }
        }

        public class LoginRequest
        {
            public string Email { get; set; } = string.Empty;
            public string Password { get; set; } = string.Empty;
        }

        // ============================ REGISTER ============================
        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterRequest req)
        {
            var email = req.Email.Trim().ToLower();

            if (string.IsNullOrWhiteSpace(req.FullName) ||
                string.IsNullOrWhiteSpace(email) ||
                string.IsNullOrWhiteSpace(req.Password))
            {
                return BadRequest("FullName, Email, Password are required.");
            }

            if (await _context.Users.AnyAsync(u => u.Email.ToLower() == email))
                return BadRequest("Email already exists.");

            if (!IsStrongPassword(req.Password))
                return BadRequest("Password must be at least 8 characters long and include uppercase, lowercase, number, and special character.");

            var user = new User
            {
                FullName = req.FullName,
                Email = email,
                PasswordHash = HashPassword(req.Password),
                PhoneNumber = req.PhoneNumber,
                Address = req.Address,
                Role = "Customer",
                CreatedAt = DateTime.Now
            };

            _context.Users.Add(user);
            await _context.SaveChangesAsync();

            return Ok("Registration successful!");
        }

        // ============================ LOGIN ============================
        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequest request)
        {
            var email = request.Email.Trim().ToLower();

            var user = await _context.Users
                .FirstOrDefaultAsync(u => u.Email.ToLower() == email);

            if (user == null || !VerifyPassword(request.Password, user.PasswordHash))
                return Unauthorized("Invalid credentials.");

            var token = GenerateJwtToken(user);
            return Ok(new { Token = token, user.FullName, user.Email, user.Role });
        }

        //  kiểm tra đúng DB
        [HttpGet("debug-user")]
        public async Task<IActionResult> DebugUser([FromQuery] string email)
        {
            var e = (email ?? "").Trim().ToLower();
            var u = await _context.Users
                .Where(x => x.Email.ToLower() == e)
                .Select(x => new { x.UserID, x.Email, x.PasswordHash })
                .FirstOrDefaultAsync();

            if (u == null)
                return Ok(new { Error = "Not found in CURRENT DB" });
            return Ok(u);
        }

        private string GenerateJwtToken(User user)
        {
            var keyStr = _cfg["Jwt:Key"]!;
            var issuer = _cfg["Jwt:Issuer"];
            var audience = _cfg["Jwt:Audience"];

            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(keyStr));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var claims = new[]
            {
                new Claim(JwtRegisteredClaimNames.Sub, user.Email),
                new Claim("role", user.Role ?? "Customer"),
                new Claim("userId", user.UserID.ToString())
            };

            var token = new JwtSecurityToken(
                issuer: issuer,
                audience: audience,
                claims: claims,
                expires: DateTime.Now.AddHours(5),
                signingCredentials: creds);

            return new JwtSecurityTokenHandler().WriteToken(token);
        }

        private string HashPassword(string password)
        {
            using var sha = SHA256.Create();
            var bytes = sha.ComputeHash(Encoding.UTF8.GetBytes(password));
            return Convert.ToBase64String(bytes);
        }

        private bool VerifyPassword(string password, string hashed)
        {
            var hashOfInput = HashPassword(password);
            return hashOfInput == hashed;
        }

        private bool IsStrongPassword(string password)
        {
            if (string.IsNullOrEmpty(password) || password.Length < 8) return false;
            bool hasUpper = password.Any(char.IsUpper);
            bool hasLower = password.Any(char.IsLower);
            bool hasDigit = password.Any(char.IsDigit);
            bool hasSpecial = password.Any(ch => !char.IsLetterOrDigit(ch));
            return hasUpper && hasLower && hasDigit && hasSpecial;
        }
    }
}
