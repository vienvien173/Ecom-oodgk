import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import productApi from "../../api/productApi";
import categoryApi from "../../api/categoryApi";

export default function EditProduct() {
  const { id } = useParams(); // 🔹 Lấy productID từ URL
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    productName: "",
    description: "",
    price: "",
    categoryID: "",
    imageUrl: "",
  });
  const [categories, setCategories] = useState([]);
  const [previewImage, setPreviewImage] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔹 Lấy chi tiết sản phẩm + danh mục khi mở trang
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resProduct, resCate] = await Promise.all([
          productApi.getById(id),
          categoryApi.getAll(),
        ]);

        if (!resProduct?.data) throw new Error("Không tìm thấy sản phẩm!");

        setProduct(resProduct.data);
        setCategories(resCate.data || []);

        // ✅ Nếu sản phẩm có hình ảnh (ProductImages trong backend)
        if (resProduct.data.images && resProduct.data.images.length > 0) {
          setPreviewImage(resProduct.data.images[0].imageUrl);
        } else if (resProduct.data.imageUrl) {
          setPreviewImage(resProduct.data.imageUrl);
        }

      } catch (err) {
        console.error("❌ Lỗi tải sản phẩm:", err);
        alert("Không thể tải dữ liệu sản phẩm!");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  // 🔹 Cập nhật dữ liệu khi nhập form
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  // 🔹 Chọn ảnh mới
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreviewImage(URL.createObjectURL(file));
      setProduct((prev) => ({ ...prev, newImageFile: file }));
    }
  };

  // 🔹 Gửi form cập nhật
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const updatedProduct = { ...product };

      // ✅ Nếu có ảnh mới thì convert sang base64 và cập nhật
      if (product.newImageFile) {
        const base64 = await fileToDataUrl(product.newImageFile);
        updatedProduct.imageUrl = base64;
      }

      // Gửi lên backend
      await productApi.update(id, updatedProduct);

      alert("✅ Cập nhật sản phẩm thành công!");
      navigate("/seller/products");
    } catch (err) {
      console.error("❌ Lỗi cập nhật:", err);
      alert("Không thể cập nhật sản phẩm!");
    }
  };

  if (loading)
    return <p style={{ textAlign: "center", marginTop: 30 }}>⏳ Đang tải dữ liệu...</p>;

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "40px auto",
        background: "#fff",
        borderRadius: "12px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        padding: "30px 40px",
      }}
    >
      <h2 style={{ color: "#273c75", textAlign: "center", marginBottom: 20 }}>
        ✏️ Chỉnh sửa sản phẩm
      </h2>

      <form onSubmit={handleSubmit}>
        {/* Tên sản phẩm */}
        <div style={fieldStyle}>
          <label style={labelStyle}>Tên sản phẩm</label>
          <input
            type="text"
            name="productName"
            value={product.productName}
            onChange={handleChange}
            required
            style={inputStyle}
          />
        </div>

        {/* Mô tả */}
        <div style={fieldStyle}>
          <label style={labelStyle}>Mô tả</label>
          <textarea
            name="description"
            value={product.description}
            onChange={handleChange}
            rows="3"
            style={inputStyle}
          />
        </div>

        {/* Giá */}
        <div style={fieldStyle}>
          <label style={labelStyle}>Giá (₫)</label>
          <input
            type="number"
            name="price"
            value={product.price}
            onChange={handleChange}
            required
            style={inputStyle}
          />
        </div>

        {/* Danh mục */}
        <div style={fieldStyle}>
          <label style={labelStyle}>Danh mục</label>
          <select
            name="categoryID"
            value={product.categoryID}
            onChange={handleChange}
            required
            style={inputStyle}
          >
            <option value="">-- Chọn danh mục --</option>
            {categories.map((c) => (
              <option key={c.categoryID} value={c.categoryID}>
                {c.categoryName}
              </option>
            ))}
          </select>
        </div>

        {/* Ảnh */}
        <div style={fieldStyle}>
          <label style={labelStyle}>Ảnh sản phẩm</label>
          {previewImage && (
            <img
              src={previewImage}
              alt="Preview"
              style={{
                width: "100%",
                maxHeight: "250px",
                objectFit: "contain",
                borderRadius: "8px",
                marginBottom: "10px",
              }}
            />
          )}
          <input type="file" accept="image/*" onChange={handleImageChange} />
        </div>

        {/* Nút hành động */}
        <div style={{ textAlign: "center", marginTop: 20 }}>
          <button type="submit" style={btnSave}>
            💾 Lưu thay đổi
          </button>
          <button
            type="button"
            onClick={() => navigate("/seller/products")}
            style={btnCancel}
          >
            ❌ Hủy
          </button>
        </div>
      </form>
    </div>
  );
}

// ===== Helper & Styles =====
const fileToDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

const fieldStyle = { marginBottom: "15px" };
const labelStyle = {
  fontWeight: 600,
  color: "#273c75",
  display: "block",
  marginBottom: 5,
};
const inputStyle = {
  width: "100%",
  padding: "8px 12px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  outline: "none",
  fontSize: "15px",
};

const btnSave = {
  background: "#273c75",
  color: "#fff",
  border: "none",
  padding: "10px 16px",
  borderRadius: "8px",
  cursor: "pointer",
  marginRight: "10px",
};

const btnCancel = {
  background: "#ccc",
  color: "#333",
  border: "none",
  padding: "10px 16px",
  borderRadius: "8px",
  cursor: "pointer",
};
