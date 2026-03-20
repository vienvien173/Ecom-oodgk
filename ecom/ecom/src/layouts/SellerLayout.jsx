// src/layouts/SellerLayout.jsx
import React, { useState, useContext } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import logo from "../assets/logo.png";

export default function SellerLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useContext(AuthContext);
  const [collapsed, setCollapsed] = useState(false);

  // Danh sách menu
  const menuItems = [
    { path: "/seller/dashboard", label: "📊 Bảng điều khiển" },
    { path: "/seller/products", label: "🛍️ Sản phẩm của tôi" },
    { path: "/seller/add-product", label: "➕ Thêm sản phẩm" },
    { path: "/seller/categories", label: "📂 Danh mục" },
  ];

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#f5f7fb",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      {/* ===== SIDEBAR ===== */}
      <aside
        style={{
          width: collapsed ? "80px" : "240px",
          background: "linear-gradient(180deg, #273c75, #40739e)",
          color: "#fff",
          transition: "width 0.3s ease",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "20px 15px",
          boxShadow: "2px 0 10px rgba(0,0,0,0.1)",
          position: "relative",
        }}
      >
        {/* Logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: collapsed ? "center" : "flex-start",
            gap: "10px",
            marginBottom: "25px",
          }}
        >
          <img
            src={logo}
            alt="Logo"
            style={{
              width: "45px",
              height: "45px",
              borderRadius: "50%",
              objectFit: "cover",
            }}
          />
          {!collapsed && (
            <h2 style={{ fontSize: "18px", fontWeight: 600 }}>EcomSys Seller</h2>
          )}
        </div>

        {/* Menu */}
        <nav style={{ flexGrow: 1 }}>
          {menuItems.map((item) => {
            const active = location.pathname.startsWith(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                style={{
                  display: "block",
                  color: "#fff",
                  textDecoration: "none",
                  background: active ? "rgba(255,255,255,0.15)" : "transparent",
                  padding: collapsed ? "10px" : "10px 15px",
                  borderRadius: "8px",
                  marginBottom: "10px",
                  fontWeight: active ? 600 : 400,
                  transition: "all 0.3s",
                  textAlign: collapsed ? "center" : "left",
                  whiteSpace: "nowrap",
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <button
          onClick={() => {
            if (window.confirm("Bạn có chắc muốn đăng xuất?")) {
              logout();
              navigate("/login");
            }
          }}
          style={{
            background: "#e84118",
            color: "#fff",
            border: "none",
            padding: "10px",
            borderRadius: "8px",
            fontWeight: 500,
            cursor: "pointer",
            width: "100%",
          }}
        >
          🚪 {collapsed ? "" : "Đăng xuất"}
        </button>

        {/* Collapse Button */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          style={{
            background: "rgba(255,255,255,0.2)",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            padding: "6px 10px",
            cursor: "pointer",
            position: "absolute",
            bottom: "20px",
            left: collapsed ? "20px" : "190px",
            transition: "left 0.3s ease",
          }}
          title={collapsed ? "Mở rộng menu" : "Thu gọn menu"}
        >
          {collapsed ? "➡️" : "⬅️"}
        </button>
      </aside>

      {/* ===== MAIN CONTENT ===== */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        {/* Header */}
        <header
          style={{
            background: "#fff",
            padding: "15px 30px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            position: "sticky",
            top: 0,
            zIndex: 10,
          }}
        >
          <h1 style={{ fontSize: 22, fontWeight: 600, color: "#273c75" }}>
            Trang Đối Tác
          </h1>

          
        </header>

        {/* Outlet để render các page con */}
        <main style={{ flex: 1, padding: "30px" }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
