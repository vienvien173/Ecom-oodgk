using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using gk.Models;
using gk.Data;

namespace gk.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SellerController : ControllerBase
    {
        private readonly AppDbContext _context;

        public SellerController(AppDbContext context)
        {
            _context = context;
        }

        // ==================== 1. Gửi yêu cầu trở thành Seller ====================
        [HttpPost("request")]
        public async Task<IActionResult> RequestSeller([FromBody] SellerRequestDto dto)
        {
            if (dto == null || dto.UserID <= 0)
                return BadRequest(new { message = "Dữ liệu không hợp lệ." });

            var user = await _context.Users.FindAsync(dto.UserID);
            if (user == null)
                return NotFound(new { message = "Người dùng không tồn tại." });

            var request = new SellerRequest
            {
                UserID = dto.UserID,
                ShopName = dto.ShopName,
                Description = dto.Description,
                Status = "Pending",
                RequestDate = DateTime.Now
            };

            _context.SellerRequests.Add(request);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Yêu cầu đăng ký người bán đã được gửi!" });
        }

        // ==================== 2. Duyệt yêu cầu Seller ====================
        [HttpPost("approve/{requestId}")]
        public async Task<IActionResult> ApproveSeller(int requestId)
        {
            var request = await _context.SellerRequests
                .FirstOrDefaultAsync(r => r.RequestID == requestId);

            if (request == null)
                return NotFound(new { message = "Không tìm thấy yêu cầu." });

            request.Status = "Approved";

            var user = await _context.Users.FindAsync(request.UserID);
            if (user != null)
            {
                user.Role = "Seller";
            }

            await _context.SaveChangesAsync();

            return Ok(new { message = "Duyệt yêu cầu Seller thành công." });
        }

        // ==================== 3. Từ chối yêu cầu Seller ====================
        [HttpPost("reject/{requestId}")]
        public async Task<IActionResult> RejectSeller(int requestId)
        {
            var request = await _context.SellerRequests
                .FirstOrDefaultAsync(r => r.RequestID == requestId);

            if (request == null)
                return NotFound(new { message = "Không tìm thấy yêu cầu." });

            request.Status = "Rejected";
            await _context.SaveChangesAsync();

            return Ok(new { message = "Yêu cầu đã bị từ chối." });
        }

        // ==================== 4. Lấy tất cả yêu cầu Seller ====================
        [HttpGet("all")]
        public async Task<IActionResult> GetAllRequests()
        {
            var result = await _context.SellerRequests
                .Include(r => r.User)
                .Select(r => new
                {
                    r.RequestID,
                    r.ShopName,
                    r.Description,
                    r.Status,
                    r.RequestDate,
                    UserName = r.User != null ? r.User.FullName : "(Không có)",
                    Email = r.User != null ? r.User.Email : ""
                })
                .ToListAsync();

            return Ok(result);
        }

        // ==================== 5. Lấy danh sách yêu cầu chờ duyệt ====================
        [HttpGet("pending")]
        public async Task<IActionResult> GetPendingRequests()
        {
            var result = await _context.SellerRequests
                .Include(r => r.User)
                .Where(r => r.Status == "Pending")
                .Select(r => new
                {
                    r.RequestID,
                    r.ShopName,
                    r.Description,
                    r.Status,
                    r.RequestDate,
                    UserName = r.User != null ? r.User.FullName : "(Không có)",
                    Email = r.User != null ? r.User.Email : ""
                })
                .ToListAsync();

            return Ok(result);
        }

        // ==================== 6. Lấy danh sách người bán ====================
        [HttpGet("list")]
        public async Task<IActionResult> GetAllSellers()
        {
            var sellers = await _context.Users
                .Where(u => (u.Role ?? "").Trim().ToLower() == "seller")
                .Select(u => new
                {
                    u.UserID,
                    u.FullName,
                    u.Email,
                    u.PhoneNumber,
                    u.Role
                })
                .ToListAsync();

            return Ok(sellers);
        }
    }
}
