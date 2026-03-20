import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaTrash, FaUserShield, FaUserTag, FaFilter } from "react-icons/fa";

export default function ManagementUser() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterRole, setFilterRole] = useState("All");

  // 🔹 Lấy danh sách người dùng
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await axios.get("https://localhost:7186/api/Users", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(res.data);
    } catch (err) {
      console.error("❌ Lỗi lấy danh sách người dùng:", err);
      alert("Không thể tải danh sách người dùng!");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Cập nhật vai trò
  const updateRole = async (id, newRole) => {
    if (!window.confirm(`Xác nhận đổi vai trò thành '${newRole}'?`)) return;
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `https://localhost:7186/api/Users/${id}/role`,
        { newRole },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      alert("✅ Cập nhật vai trò thành công!");
      setUsers((prev) =>
        prev.map((u) =>
          u.userID === id ? { ...u, role: newRole } : u
        )
      );
    } catch (err) {
      console.error("❌ Lỗi cập nhật vai trò:", err);
      alert(err.response?.data?.message || "Cập nhật thất bại!");
    }
  };

  // 🔹 Xóa người dùng
  const deleteUser = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa người dùng này?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`https://localhost:7186/api/Users/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("🗑️ Xóa người dùng thành công!");
      setUsers((prev) => prev.filter((u) => u.userID !== id));
    } catch (err) {
      console.error("❌ Lỗi xóa người dùng:", err);
      alert("Không thể xóa người dùng này!");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // 🔹 Lọc theo vai trò
  const filteredUsers =
    filterRole === "All"
      ? users
      : users.filter((u) => u.role?.toLowerCase() === filterRole.toLowerCase());

  if (loading)
    return (
      <p className="text-center mt-10 text-gray-600 text-lg font-medium">
        ⏳ Đang tải dữ liệu...
      </p>
    );

  return (
    <div className="p-8 bg-gray-50 min-h-screen font-[Poppins]">
      {/* ===== Header + Bộ lọc ===== */}
      <div className="bg-white border border-gray-300 rounded-xl shadow-md p-6 mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          Quản lý người dùng
        </h2>

        <div className="flex items-center gap-3">
          <FaFilter className="text-blue-600 text-lg" />
          <select
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
          >
            <option value="All">Tất cả</option>
            <option value="Admin">Admin</option>
            <option value="Seller">Seller</option>
            <option value="Customer">Customer</option>
          </select>
        </div>
      </div>

      {/* ===== Bảng người dùng ===== */}
      <div
        style={{
          backgroundColor: "white",
          border: "1px solid #000",
          borderRadius: "10px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          overflowX: "auto",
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
              <th style={thStyle}>Họ tên</th>
              <th style={thStyle}>Email</th>
              <th style={thStyle}>Số điện thoại</th>
              <th style={thStyle}>Địa chỉ</th>
              <th style={thStyle}>Vai trò</th>
              <th style={thStyle}>Hành động</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map((u, index) => (
                <tr key={u.userID} style={trStyle}>
                  <td style={tdCenter}>{index + 1}</td>
                  <td style={tdLeft}>{u.fullName}</td>
                  <td style={tdLeft}>{u.email}</td>
                  <td style={tdCenter}>{u.phoneNumber || "-"}</td>
                  <td style={tdLeft}>{u.address || "-"}</td>
                  <td style={tdCenter}>
                    <span
                      style={{
                        padding: "4px 8px",
                        borderRadius: "12px",
                        fontSize: "12px",
                        fontWeight: 600,
                        backgroundColor:
                          u.role === "Admin"
                            ? "#fee2e2"
                            : u.role === "Seller"
                            ? "#fef3c7"
                            : "#dcfce7",
                        color:
                          u.role === "Admin"
                            ? "#b91c1c"
                            : u.role === "Seller"
                            ? "#92400e"
                            : "#166534",
                        border: "1px solid rgba(0,0,0,0.2)",
                      }}
                    >
                      {u.role || "Chưa có"}
                    </span>
                  </td>
                  <td style={tdCenter}>
                    {u.role !== "Admin" && (
                      <div style={{ display: "flex", justifyContent: "center", gap: "8px", flexWrap: "wrap" }}>
                        <button
                          onClick={() => updateRole(u.userID, "Seller")}
                          style={btnYellow}
                        >
                          <FaUserTag /> Seller
                        </button>
                        <button
                          onClick={() => updateRole(u.userID, "Customer")}
                          style={btnBlue}
                        >
                          <FaUserShield /> Customer
                        </button>
                        <button
                          onClick={() => deleteUser(u.userID)}
                          style={btnRed}
                        >
                          <FaTrash /> Xóa
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" style={noDataStyle}>
                  Không có người dùng nào.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* === Inline Styles === */
const thStyle = {
  border: "1px solid #000",
  padding: "10px",
  textAlign: "center",
  fontWeight: 600,
};

const tdLeft = {
  border: "1px solid #000",
  padding: "8px",
  textAlign: "left",
  color: "#111827",
};

const tdCenter = {
  border: "1px solid #000",
  padding: "8px",
  textAlign: "center",
  color: "#111827",
};

const trStyle = {
  borderBottom: "1px solid #ccc",
};

const noDataStyle = {
  border: "1px solid #000",
  padding: "16px",
  textAlign: "center",
  color: "#555",
  fontStyle: "italic",
};

const btnYellow = {
  display: "flex",
  alignItems: "center",
  gap: "4px",
  backgroundColor: "#dab00bff",
  color: "white",
  border: "none",
  padding: "6px 10px",
  borderRadius: "6px",
  cursor: "pointer",
};

const btnBlue = {
  display: "flex",
  alignItems: "center",
  gap: "4px",
  backgroundColor: "#14ae3dff",
  color: "white",
  border: "none",
  padding: "6px 10px",
  borderRadius: "6px",
  cursor: "pointer",
};

const btnRed = {
  display: "flex",
  alignItems: "center",
  gap: "4px",
  backgroundColor: "#dc2626",
  color: "white",
  border: "none",
  padding: "6px 10px",
  borderRadius: "6px",
  cursor: "pointer",
};
