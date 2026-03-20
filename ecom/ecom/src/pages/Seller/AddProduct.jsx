import React, { useState, useEffect } from "react";
import categoryApi from "../../api/categoryApi";
import productApi from "../../api/productApi";
import { useNavigate } from "react-router-dom";

export default function AddProduct() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [productData, setProductData] = useState({
    productName: "",
    description: "",
    price: "",
    stock: "",
    categoryID: "",
  });
  const [images, setImages] = useState([]);

  // 🔹 Lấy danh sách danh mục từ backend
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await categoryApi.getAll();
        setCategories(res.data || []);
      } catch (error) {
        console.error("❌ Lỗi tải danh mục:", error);
      }
    };
    fetchCategories();
  }, []);

  // 🔹 Xử lý thay đổi input
  const handleChange = (e) => {
    setProductData({ ...productData, [e.target.name]: e.target.value });
  };

  // 🔹 Xử lý chọn ảnh
  const handleFileChange = (e) => {
    setImages([...e.target.files]);
  };

  // 🔹 Gửi form lên backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!productData.productName || !productData.price || !productData.categoryID) {
        alert("⚠️ Vui lòng nhập đầy đủ thông tin sản phẩm!");
        return;
      }

      // 1️⃣ Tạo sản phẩm mới
      const res = await productApi.create(productData);
      const newProduct = res.data;
      console.log("✅ Sản phẩm đã thêm:", newProduct);

      // 2️⃣ Upload ảnh nếu có
      if (images.length > 0) {
        await productApi.uploadFilesAsDataUrl(newProduct.productID, images);
      }

      alert("🎉 Thêm sản phẩm thành công!");
      navigate("/seller/my-products");
    } catch (err) {
      console.error("❌ Lỗi khi thêm sản phẩm:", err);
      alert("Thêm sản phẩm thất bại!");
    }
  };

  return (
    <div style={{ maxWidth: 800, margin: "40px auto", background: "#fff", padding: 30, borderRadius: 12, boxShadow: "0 4px 10px rgba(0,0,0,0.1)" }}>
      <h2 style={{ textAlign: "center", color: "#273c75" }}>🛍️ Thêm sản phẩm mới</h2>
      <form onSubmit={handleSubmit} style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 20 }}>
        
        {/* Tên sản phẩm */}
        <div>
          <label>Tên sản phẩm:</label>
          <input
            type="text"
            name="productName"
            value={productData.productName}
            onChange={handleChange}
            required
            style={inputStyle}
          />
        </div>

        {/* Mô tả */}
        <div>
          <label>Mô tả:</label>
          <textarea
            name="description"
            value={productData.description}
            onChange={handleChange}
            rows="4"
            style={{ ...inputStyle, resize: "none" }}
          />
        </div>

        {/* Giá */}
        <div>
          <label>Giá (VNĐ):</label>
          <input
            type="number"
            name="price"
            value={productData.price}
            onChange={handleChange}
            required
            style={inputStyle}
          />
        </div>

        {/* Số lượng */}
        <div>
          <label>Tồn kho:</label>
          <input
            type="number"
            name="stock"
            value={productData.stock}
            onChange={handleChange}
            required
            style={inputStyle}
          />
        </div>

        {/* Danh mục */}
        <div>
          <label>Danh mục:</label>
          <select
            name="categoryID"
            value={productData.categoryID}
            onChange={handleChange}
            required
            style={inputStyle}
          >
            <option value="">-- Chọn danh mục --</option>
            {categories.map((cate) => (
              <option key={cate.categoryID} value={cate.categoryID}>
                {cate.categoryName}
              </option>
            ))}
          </select>
        </div>

        {/* Ảnh */}
        <div>
          <label>Ảnh sản phẩm:</label>
          <input type="file" multiple accept="image/*" onChange={handleFileChange} />
          {images.length > 0 && (
            <div style={{ marginTop: 10, display: "flex", gap: 10, flexWrap: "wrap" }}>
              {Array.from(images).map((img, i) => (
                <img
                  key={i}
                  src={URL.createObjectURL(img)}
                  alt="preview"
                  style={{ width: 100, height: 100, objectFit: "cover", borderRadius: 8 }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Nút submit */}
        <button type="submit" style={btnStyle}>💾 Thêm sản phẩm</button>
      </form>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  marginTop: "5px",
};

const btnStyle = {
  background: "#273c75",
  color: "white",
  border: "none",
  padding: "12px",
  borderRadius: "8px",
  fontSize: "16px",
  cursor: "pointer",
};
