import React, { useContext, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { AuthContext } from "./context/AuthContext";

import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import AdminLayout from "./layouts/AdminLayout";
import SellerLayout from "./layouts/SellerLayout";
import CustomerLayout from "./layouts/CustomerLayout";

export default function App() {
  const { user, setUser } = useContext(AuthContext);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser && !user) {
      setUser(JSON.parse(storedUser));
    }
  }, [user, setUser]);

  return (
    <Routes>
      {}
      <Route path="/" element={<Navigate to="/customer" replace />} />
      <Route path="/customer/*" element={<CustomerLayout />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {}
      <Route
        path="/admin/*"
        element={
          user?.role === "Admin" ? (
            <AdminLayout />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      <Route
        path="/seller/*"
        element={
          user?.role === "Seller" ? (
            <SellerLayout />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      {}
      <Route path="*" element={<Navigate to="/customer" replace />} />
    </Routes>
  );
}
