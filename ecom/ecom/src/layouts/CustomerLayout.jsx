// src/layouts/CustomerLayout.jsx
import React, { useContext, useState, useEffect } from "react";
import { Link, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import logo from "../assets/logo.png";
import banner1 from "../assets/banner1.png";
import categoryApi from "../api/categoryApi";

// ✅ Import các trang thật
import Home from "../pages/Customer/Home";
import RegisterPartner from "../pages/Partner/RegisterPartner";

// ===== Placeholder pages =====
const CartPlaceholder = () => (
  <div style={{ padding: 20 }}>
    <h2>🛒 Giỏ hàng</h2>
  </div>
);

const OrdersPlaceholder = () => (
  <div style={{ padding: 20 }}>
    <h2>📦 Theo dõi đơn hàng</h2>
  </div>
);

export default function CustomerLayout() {
  const { user, logout } = useContext(AuthContext);
  const [openDropdown, setOpenDropdown] = useState(false);
  const [categories, setCategories] = useState([]);
  const [showCategoryMenu, setShowCategoryMenu] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // 🔹 Lấy danh mục từ backend
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await categoryApi.getAll();
        setCategories(res.data || []);
      } catch (err) {
        console.error("❌ Lỗi tải danh mục:", err);
      }
    };
    fetchCategories();
  }, []);

  const handleLogout = () => {
    logout();
    setOpenDropdown(false);
    navigate("/");
  };

  return (
    <div style={{ background: "#f5f7fb", minHeight: "100vh" }}>
      {/* ===== HEADER + NAVBAR ===== */}
      <header
        style={{
          background: "#cfddffff",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 40px",
          position: "sticky",
          top: 0,
          zIndex: 100,
          height: "70px",
        }}
      >
        {/* Logo + Menu */}
        <div style={{ display: "flex", alignItems: "center", gap: "25px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              cursor: "pointer",
            }}
            onClick={() => navigate("/customer")}
          >
            <img
              src={logo}
              alt="EcomSys"
              style={{ width: 45, height: 45, borderRadius: "50%" }}
            />
          </div>

          {/* ===== MENU ===== */}
          <nav
            style={{
              display: "flex",
              gap: "25px",
              color: "#273c75",
              fontWeight: 600,
              marginLeft: "40px",
              position: "relative",
            }}
          >
            {/* Dropdown danh mục sản phẩm */}
            <div
              style={{ position: "relative" }}
              onMouseEnter={() => setShowCategoryMenu(true)}
              onMouseLeave={() => setShowCategoryMenu(false)}
            >
              <span style={{ ...navLink, cursor: "pointer" }}>Sản phẩm ⌄</span>
              {showCategoryMenu && (
                <div
                  style={{
                    position: "absolute",
                    top: "30px",
                    left: 0,
                    background: "#fff",
                    color: "#273c75",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    borderRadius: "10px",
                    padding: "10px 0",
                    zIndex: 20,
                    minWidth: "200px",
                  }}
                >
                  {categories.length === 0 ? (
                    <p style={{ padding: "10px 20px", color: "#888" }}>
                      (Không có danh mục)
                    </p>
                  ) : (
                    categories.map((cate) => (
                      <div
                        key={cate.categoryID}
                        onClick={() =>
                          navigate(`/customer/category/${cate.categoryID}`)
                        }
                        style={{
                          padding: "10px 20px",
                          cursor: "pointer",
                          transition: "0.3s",
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.background = "#f0f4ff")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.background = "transparent")
                        }
                      >
                        {cate.categoryName}
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            <Link to="cart" style={navLink}>
              Giỏ hàng
            </Link>
            <Link to="orders" style={navLink}>
              Theo dõi đơn
            </Link>
            <Link to="partner/register" style={navLink}>
              Đăng ký đối tác
            </Link>
          </nav>
        </div>

        {/* ===== Ô tìm kiếm ===== */}
        <input
          type="text"
          placeholder="Tìm kiếm sản phẩm..."
          style={{
            width: "35%",
            padding: "9px 15px",
            border: "1px solid #ccc",
            borderRadius: "20px",
            outline: "none",
          }}
        />

        {/* ===== User icon ===== */}
        <div style={{ position: "relative" }}>
          <div
            onClick={() => {
              if (user) setOpenDropdown(!openDropdown);
              else navigate("/login");
            }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              cursor: "pointer",
              userSelect: "none",
              color: "#273c75",
              fontWeight: 600,
            }}
          >
            <span style={{ fontSize: 22 }}>👤</span>
            {!user && (
              <span style={{ color: "#4a90e2" }}>Đăng nhập / Đăng ký</span>
            )}
          </div>

          {/* Dropdown user info */}
          {user && openDropdown && (
            <div
              style={{
                position: "absolute",
                right: 0,
                top: "50px",
                background: "#fff",
                boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
                borderRadius: "10px",
                overflow: "hidden",
                minWidth: "220px",
                zIndex: 10,
              }}
            >
              <div
                style={{
                  padding: "12px 16px",
                  borderBottom: "1px solid #eee",
                }}
              >
                <div style={{ fontWeight: 700, color: "#273c75" }}>
                  {user.fullName || "Người dùng"}
                </div>
                <div style={{ fontSize: 13, color: "#888" }}>{user.email}</div>
              </div>
              <div style={{ padding: "8px 12px" }}>
                <button
                  onClick={handleLogout}
                  style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: "8px",
                    background: "#e84118",
                    border: "none",
                    color: "#fff",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  🚪 Đăng xuất
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* ===== BANNER CHỈ HIỆN Ở TRANG HOME ===== */}
      {location.pathname === "/customer" && (
        <div style={{ width: "100%", marginTop: "5px" }}>
          <img
            src={banner1}
            alt="Banner khuyến mãi"
            style={{
              display: "block",
              width: "90%",
              maxWidth: "1200px",
              height: "auto",
              margin: "20px auto",
              borderRadius: "12px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            }}
          />
        </div>
      )}

      {/* ===== MAIN CONTENT ===== */}
      <main style={{ padding: "30px 60px" }}>
        <Routes>
          <Route index element={<Home />} /> {/* ✅ Trang Home thật */}
          <Route path="cart" element={<CartPlaceholder />} />
          <Route path="orders" element={<OrdersPlaceholder />} />
          <Route path="partner/register" element={<RegisterPartner />} />
        </Routes>
      </main>
    </div>
  );
}

// ===== CSS link style =====
const navLink = {
  textDecoration: "none",
  color: "#010035ff",
  fontWeight: 600,
};
