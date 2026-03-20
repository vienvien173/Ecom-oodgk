// src/pages/Customer/Home.jsx
import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import productApi from "../../api/productApi";

const API_BASE_URL = "https://localhost:7186";

export default function Home() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔹 Gọi API thật khi load trang
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await productApi.getAll(); // GET /api/Product
        setProducts(res.data || []);
      } catch (error) {
        console.error(" Lỗi tải sản phẩm:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleAddToCart = (product) => {
    if (!user) {
      alert("Bạn cần đăng nhập để thêm sản phẩm vào giỏ hàng!");
      navigate("/login");
      return;
    }
    alert(`Đã thêm "${product.productName}" vào giỏ hàng!`);
  };

  if (loading) {
    return (
      <div
        style={{
          textAlign: "center",
          marginTop: "100px",
          fontSize: "18px",
          color: "#333",
        }}
      >
        Đang tải sản phẩm...
      </div>
    );
  }

  return (
    <div
      style={{
        padding: "40px 60px",
        background: "#f5f7fb",
        minHeight: "100vh",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "30px",
          color: "#273c75",
          fontWeight: 700,
        }}
      >
        🛍️ Sản phẩm nổi bật
      </h1>

      {products.length === 0 ? (
        <p style={{ textAlign: "center", color: "#888" }}>
          Hiện chưa có sản phẩm nào.
        </p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "25px",
          }}
        >
          {products.map((product) => (
            <div
              key={product.productID}
              style={{
                background: "#fff",
                borderRadius: "12px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                transition: "transform 0.3s ease",
                overflow: "hidden",
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.transform = "translateY(-5px)")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.transform = "translateY(0)")
              }
            >
              {/* Ảnh sản phẩm */}
              <div style={{ position: "relative" }}>
                <img
                  src={
                  product.imageUrl
      ? `${API_BASE_URL}${product.imageUrl}` // ⚙️ đúng đường dẫn tới ảnh thật
      : "/images/products/noimage.jpg"
                  }
                  alt={product.productName}
                  style={{
                    width: "100%",
                    height: "250px",
                    objectFit: "cover",
                  }}
                />
              </div>

              {/* Thông tin sản phẩm */}
              <div style={{ padding: "15px" }}>
                <h3
                  style={{
                    fontSize: "16px",
                    color: "#333",
                    marginBottom: "10px",
                    height: "40px",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {product.productName}
                </h3>

                <p
                  style={{
                    color: "#4a90e2",
                    fontWeight: 600,
                    fontSize: "17px",
                    marginBottom: "10px",
                  }}
                >
                  {product.price?.toLocaleString("vi-VN")} ₫
                </p>

                {/* 🔹 Chỉ hiển thị nếu có danh mục */}
                {product.categoryName && (
                  <p
                    style={{
                      color: "#888",
                      fontSize: "13px",
                      marginBottom: "15px",
                      height: "20px",
                    }}
                  >
                    {product.categoryName}
                  </p>
                )}

                {/* Nút hành động */}
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <Link
                    to={`/customer/product/${product.productID}`}
                    style={{
                      textDecoration: "none",
                      background: "#5563DE",
                      color: "#fff",
                      padding: "8px 12px",
                      borderRadius: "8px",
                      fontSize: "14px",
                      fontWeight: 500,
                    }}
                  >
                    Xem chi tiết
                  </Link>
                  <button
                    onClick={() => handleAddToCart(product)}
                    style={{
                      background: "#4a90e2",
                      color: "#fff",
                      border: "none",
                      padding: "8px 12px",
                      borderRadius: "8px",
                      fontSize: "14px",
                      cursor: "pointer",
                    }}
                  >
                    🛒 Thêm giỏ
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
