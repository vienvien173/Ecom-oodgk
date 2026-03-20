using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace gk.Models
{
    public class Product
    {
        [Key]
        [JsonIgnore]
        public int ProductID { get; set; }
        public int? StoreID { get; set; }
        public int? CategoryID { get; set; }

        [Required]
        public string ProductName { get; set; } = string.Empty;

        public string? Description { get; set; }

        public decimal? Price { get; set; }

        public int? Stock { get; set; }

        public DateTime? CreatedAt { get; set; }

        // 🔗 Quan hệ 1-n với ProductImage
        public ICollection<ProductImage>? ProductImages { get; set; }
    }
}
