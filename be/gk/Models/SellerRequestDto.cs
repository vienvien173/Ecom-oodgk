namespace gk.Models
{
    public class SellerRequestDto
    {
        public int UserID { get; set; }
        public required string ShopName { get; set; }
        public required string Description { get; set; }
    }
}
