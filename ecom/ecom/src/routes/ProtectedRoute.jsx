import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

/**

 * @param {JSX.Element} element 
 * @param {string[]} allowedRoles 
 */
export default function ProtectedRoute({ element, allowedRoles }) {
  const { user: contextUser } = useContext(AuthContext);
const storedUser = JSON.parse(localStorage.getItem("user"));
const user = contextUser || storedUser;



  if (!user) {
    alert("Vui lòng đăng nhập để tiếp tục!");
    return <Navigate to="/login" replace />;
  }
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    alert("Bạn không có quyền truy cập trang này!");
    return <Navigate to="/" replace />;
  }

  return element;
}
