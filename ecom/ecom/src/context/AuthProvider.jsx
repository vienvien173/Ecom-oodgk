import React, { useState, useEffect } from "react";
import { AuthContext } from "./AuthContext";
import userAPI from "../api/userApi";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🧠 Hàm đăng nhập
  const login = async (email, password, navigate) => {
    try {
      const res = await userAPI.login({ email, password });
      const { token, fullName, role } = res.data;

      localStorage.setItem("token", token);
      const userData = { email, fullName, role };
      localStorage.setItem("user", JSON.stringify(userData));

      setUser(userData);

      // ✅ Chuyển hướng theo role
      if (role === "Customer") navigate("/customer");
      else if (role === "Seller") navigate("/seller");
      else if (role === "Admin") navigate("/admin");
    } catch (err) {
      console.error("❌ Lỗi đăng nhập:", err);
      alert("Sai email hoặc mật khẩu!");
    }
  };

  // 🚪 Đăng xuất
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  // 💾 Giữ đăng nhập sau reload
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
    setLoading(false);
  }, []);

  // 🕓 Chờ load xong trước khi render app
  if (loading) return <div style={{ textAlign: "center", marginTop: "50px" }}>Đang tải...</div>;

  return (
    <AuthContext.Provider value={{ user, login, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};
