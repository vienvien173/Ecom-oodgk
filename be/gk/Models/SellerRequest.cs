using System.ComponentModel.DataAnnotations;

namespace gk.Models
{
    public class SellerRequest
    {
        [Key]  // 🔑 Bắt buộc EF hiểu đây là Primary Key
        public int RequestID { get; set; } // Khóa chính
        public int UserID { get; set; }    // Khóa ngoại tới User
        public string? ShopName { get; set; }
        public string? Description { get; set; }
        public string Status { get; set; } = "Pending";
        public DateTime RequestDate { get; set; } = DateTime.Now;

        // Quan hệ với bảng Users (optional)
        public User? User { get; set; }
    }
}
