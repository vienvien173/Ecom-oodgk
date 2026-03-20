using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace gk.Models
{
    public class Category
    {
        [Key]
        [JsonIgnore]
        public int CategoryID { get; set; }

        [Required]
        [MaxLength(100)]
        public string CategoryName { get; set; } = string.Empty;

        [MaxLength(255)]
        public string? Description { get; set; }

        // Quan hệ 1-n: 1 Category có nhiều Product
        [JsonIgnore]
        public ICollection<Product>? Products { get; set; }
    }
}
