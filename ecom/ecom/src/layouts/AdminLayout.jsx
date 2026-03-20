// src/layouts/AdminLayout.jsx
import React, { useContext } from "react";
import { Link, Outlet, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import Dashboard from "../pages/Admin/Dashboard";
import { AuthContext } from "../context/AuthContext";
import logo from "../assets/logo.png";
import ManagementUser from "../pages/Admin/ManageUsers";
import ManageSellerRequests from "../pages/Admin/ManageSellerRequests";
import ManageProducts from "../pages/Admin/ManageProducts";


export default function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout, user } = useContext(AuthContext);

  // 🔹 Menu sidebar
  const menuItems = [
    // { to: "/admin/dashboard", icon: "📊", label: "Bảng điều khiển" },
    { to: "/admin/products", icon: "", label: "Quản lý sản phẩm" },
    { to: "/admin/seller-requests", icon: "", label: "Duyệt đối tác" },
    { to: "/admin/users", icon: "", label: "Quản lý người dùng" },
  ];

  const handleLogout = () => {
    if (window.confirm("Bạn có chắc muốn đăng xuất?")) {
      logout();
      navigate("/login");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#f5f7fa",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      {/* ========== SIDEBAR ========== */}
      <aside
        style={{
          width: "250px",
          background: "#273c75",
          color: "#fff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "25px 0",
          boxShadow: "2px 0 12px rgba(0,0,0,0.1)",
          position: "sticky",
          top: 0,
          height: "100vh",
        }}
      >
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <img
            src={logo}
            alt="Logo"
            style={{
              width: 85,
              height: 85,
              borderRadius: "50%",
              objectFit: "cover",
              boxShadow: "0 0 8px rgba(255,255,255,0.3)",
            }}
          />
          <h2 style={{ marginTop: 10, fontSize: 18, fontWeight: 600 }}>
            EcomSys Admin
          </h2>
          {user && (
            <p style={{ fontSize: 13, opacity: 0.8 }}>
               Xin chào, <b>{user.fullName}</b>
            </p>
          )}
        </div>

        {/* Navigation */}
        <nav
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
            padding: "0 20px",
          }}
        >
          {menuItems.map((item) => {
            const isActive = location.pathname.startsWith(item.to);
            return (
              <NavItem
                key={item.to}
                to={item.to}
                icon={item.icon}
                label={item.label}
                active={isActive}
              />
            );
          })}
        </nav>

        {/* Đăng xuất */}
        <div style={{ padding: "0 20px", marginTop: 20 }}>
          <button
            onClick={handleLogout}
            style={logoutBtn}
            onMouseOver={(e) =>
              (e.currentTarget.style.background = "#c23616")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.background = "#e84118")
            }
          >
             Đăng xuất
          </button>
        </div>

        {/* Footer */}
        <div
          style={{
            textAlign: "center",
            fontSize: 13,
            opacity: 0.7,
            marginTop: "auto",
            padding: "15px 0",
            borderTop: "1px solid rgba(255,255,255,0.1)",
          }}
        >
           2025 EcomSys Admin
        </div>
      </aside>

      {/* ========== MAIN CONTENT ========== */}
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
            zIndex: 100,
          }}
        >
          <h1 style={{ fontSize: 22, fontWeight: 600, color: "#273c75" }}>
            Trang quản trị
          </h1>
            
          <button
            style={createBtn}
            onMouseOver={(e) =>
              (e.currentTarget.style.background =
                "linear-gradient(90deg, #3aa92c, #44bd32)")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.background =
                "linear-gradient(90deg, #44bd32, #4cd137)")
            }
            onClick={() => alert("Tính năng đang được phát triển!")}
          >
            + Tạo mới
          </button>
        </header>
            <Routes>
  {/* <Route path="/dashboard" element={<Dashboard />} /> */}
  <Route path="/users" element={<ManagementUser />} />
   <Route path="/seller-requests" element={<ManageSellerRequests />} />
   <Route path="products" element={<ManageProducts />} /> 
   {/*  thêm dòng khác */}
</Routes>
        {/* Nội dung chính */}
        <main
          style={{
            flex: 1,
            padding: "30px",
            background: "#f5f7fa",
            overflowY: "auto",
          }}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}

/* ========== COMPONENT LINK ITEM ========== */
const NavItem = ({ to, icon, label, active }) => (
  <Link
    to={to}
    style={{
      ...navLink,
      background: active ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.05)",
      fontWeight: active ? 600 : 500,
      transform: active ? "translateX(5px)" : "none",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.background = "rgba(255,255,255,0.15)";
      e.currentTarget.style.transform = "translateX(5px)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.background = active
        ? "rgba(255,255,255,0.25)"
        : "rgba(255,255,255,0.05)";
      e.currentTarget.style.transform = active ? "translateX(5px)" : "none";
    }}
  >
    <span style={{ fontSize: 18, marginRight: 10 }}>{icon}</span>
    {label}
  </Link>
);

/* ========== STYLES ========== */
const navLink = {
  textDecoration: "none",
  color: "#fff",
  padding: "10px 15px",
  borderRadius: "8px",
  transition: "all 0.3s ease",
  display: "flex",
  alignItems: "center",
};

const logoutBtn = {
  width: "100%",
  padding: "10px",
  borderRadius: "8px",
  border: "none",
  background: "#e84118",
  color: "#fff",
  fontWeight: 600,
  cursor: "pointer",
  transition: "0.3s",
};

const createBtn = {
  background: "linear-gradient(90deg, #44bd32, #4cd137)",
  color: "#fff",
  border: "none",
  padding: "10px 18px",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: 500,
  boxShadow: "0 4px 10px rgba(76,209,55,0.3)",
  transition: "0.3s",
};
