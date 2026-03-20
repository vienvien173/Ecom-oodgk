using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace gk.Models
{
    public class ProductImage
    {
        [Key]
        [JsonIgnore]
        public int ImageID { get; set; }

        [ForeignKey("Product")]
        [JsonIgnore]
        public int ProductID { get; set; }

        [Required]
        public string ImageUrl { get; set; } = string.Empty;

        // Quan hệ tới Product
        [JsonIgnore]
        public Product? Product { get; set; }
    }
}
