import React, { useEffect, useState } from "react";
import axios from "axios";

export default function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await axios.get("https://localhost:7186/api/AdminProducts", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(res.data);
    } catch (err) {
      console.error("❌ Lỗi lấy danh sách sản phẩm:", err);
      alert("Không thể tải danh sách sản phẩm!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading)
    return <p className="text-center mt-5 text-gray-500">Đang tải dữ liệu...</p>;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        Quản lý sản phẩm
      </h2>

      {/* Bảng sản phẩm */}
      <div
        style={{
          overflowX: "auto",
          backgroundColor: "white",
          border: "1px solid #000",
          borderRadius: "8px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: "14px",
          }}
        >
          <thead style={{ backgroundColor: "#2e3660ff", color: "white" }}>
            <tr>
              <th style={thStyle}>STT</th>
              <th style={thStyle}>Hình ảnh</th>
              <th style={thStyle}>Tên sản phẩm</th>
              <th style={thStyle}>Danh mục</th>
              <th style={thStyle}>Cửa hàng</th>
              <th style={thStyle}>Giá</th>
              <th style={thStyle}>Tồn kho</th>
              <th style={thStyle}>Ngày tạo</th>
            </tr>
          </thead>

          <tbody>
            {products.length > 0 ? (
              products.map((p, index) => (
                <tr
                  key={p.productID}
                  style={{
                    borderBottom: "1px solid #ccc",
                    textAlign: "center",
                  }}
                >
                  <td style={tdStyle}>{index + 1}</td>

                  {/* Ảnh sản phẩm */}
                  <td style={tdStyle}>
                    {p.imageUrl ? (
                      <img
                        src={`https://localhost:7186${p.imageUrl}`}
                        alt={p.productName}
                        style={{
                          width: "40px",
                          height: "40px",
                          objectFit: "cover",
                          borderRadius: "4px",
                          border: "1px solid #999",
                        }}
                      />
                    ) : (
                      <span style={{ color: "#888", fontStyle: "italic" }}>
                        Không có ảnh
                      </span>
                    )}
                  </td>

                  {/* Thông tin sản phẩm */}
                  <td style={{ ...tdStyle, textAlign: "left" }}>
                    {p.productName}
                  </td>
                  <td style={tdStyle}>{p.categoryName}</td>
                  <td style={tdStyle}>{p.storeName}</td>
                  <td style={{ ...tdStyle, textAlign: "right" }}>
                    {p.price?.toLocaleString("vi-VN")} ₫
                  </td>
                  <td style={tdStyle}>{p.stock}</td>
                  <td style={tdStyle}>
                    {new Date(p.createdAt).toLocaleDateString("vi-VN")}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" style={noDataStyle}>
                  Không có sản phẩm nào.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// --- CSS inline riêng ---
const thStyle = {
  border: "1px solid #000",
  padding: "10px",
  fontWeight: "600",
  textAlign: "center",
};

const tdStyle = {
  border: "1px solid #000",
  padding: "8px",
  verticalAlign: "middle",
};

const noDataStyle = {
  border: "1px solid #000",
  padding: "12px",
  textAlign: "center",
  color: "#555",
  fontStyle: "italic",
};
