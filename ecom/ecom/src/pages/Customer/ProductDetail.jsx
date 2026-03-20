import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { CartContext } from "../../context/CartContext";
import mockProducts from "../../mock/products";

export default function ProductDetail() {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");

  // ✅ Giả lập load sản phẩm từ mock
  useEffect(() => {
    const found = mockProducts.find((p) => p.id === Number(id));
    if (found) {
      setProduct(found);
      setSelectedImage(found.images?.[0]);
    }
  }, [id]);

  const handleAddToCart = () => {
    if (!user) {
      alert("🔒 Bạn cần đăng nhập để thêm vào giỏ hàng!");
      navigate("/login");
      return;
    }
    addToCart(product);
    alert(`✅ Đã thêm "${product.name}" vào giỏ hàng.`);
  };

  if (!product)
    return (
      <p style={{ textAlign: "center", marginTop: 50 }}>⏳ Đang tải sản phẩm...</p>
    );

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "40px",
        justifyContent: "center",
        padding: "40px",
        background: "#f9fbfd",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      {/* ======== PHẦN HÌNH ẢNH ======== */}
      <div
        style={{
          flex: "1 1 400px",
          background: "#fff",
          padding: "25px",
          borderRadius: "16px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          textAlign: "center",
        }}
      >
        {/* Ảnh chính */}
        <img
          src={selectedImage}
          alt={product.name}
          style={{
            width: "100%",
            maxWidth: "420px",
            height: "420px",
            objectFit: "cover",
            borderRadius: "14px",
            transition: "0.3s",
          }}
        />

        {/* Danh sách ảnh phụ */}
        <div
          style={{
            display: "flex",
            gap: "10px",
            marginTop: "15px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {product.images?.map((img, index) => (
            <div
              key={index}
              onClick={() => setSelectedImage(img)}
              style={{
                width: "85px",
                height: "85px",
                borderRadius: "10px",
                overflow: "hidden",
                cursor: "pointer",
                border:
                  selectedImage === img
                    ? "2px solid #4a90e2"
                    : "1px solid #ddd",
                transition: "0.2s",
              }}
            >
              <img
                src={img}
                alt={`Hình ${index + 1}`}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* ======== PHẦN THÔNG TIN ======== */}
      <div
        style={{
          flex: "1 1 450px",
          background: "#fff",
          padding: "30px",
          borderRadius: "16px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        }}
      >
        <h1
          style={{
            fontSize: "26px",
            fontWeight: 700,
            color: "#2c3e50",
            marginBottom: "10px",
          }}
        >
          {product.name}
        </h1>

        <p
          style={{
            fontSize: "24px",
            fontWeight: 700,
            color: "#e67e22",
            margin: "15px 0",
          }}
        >
          {product.price.toLocaleString("vi-VN")} ₫
        </p>

        <p style={{ color: "#555", marginBottom: 15 }}>
          <strong>Danh mục:</strong> {product.category}
        </p>

        <p
          style={{
            color: "#444",
            lineHeight: 1.6,
            marginBottom: 25,
            fontSize: 15,
          }}
        >
          {product.description}
        </p>

        {/* ✅ Nút thêm giỏ hàng */}
        <button
          onClick={handleAddToCart}
          style={{
            background: "linear-gradient(90deg, #4a90e2, #5563DE)",
            color: "#fff",
            border: "none",
            padding: "14px 28px",
            fontSize: "16px",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: 600,
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            transition: "0.3s",
          }}
          onMouseOver={(e) =>
            (e.target.style.background =
              "linear-gradient(90deg, #3b78d8, #4452cc)")
          }
          onMouseOut={(e) =>
            (e.target.style.background =
              "linear-gradient(90deg, #4a90e2, #5563DE)")
          }
        >
          🛒 Thêm vào giỏ hàng
        </button>
      </div>
    </div>
  );
}
