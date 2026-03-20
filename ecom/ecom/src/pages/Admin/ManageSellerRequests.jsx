import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaCheckCircle, FaTimesCircle, FaFilter } from "react-icons/fa";

export default function ManageSellerRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await axios.get("https://localhost:7186/api/SellerRequests", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRequests(res.data);
    } catch (err) {
      console.error("❌ Lỗi lấy danh sách yêu cầu:", err);
      alert("Không thể tải danh sách yêu cầu!");
    } finally {
      setLoading(false);
    }
  };

  const approveRequest = async (id) => {
    if (!window.confirm("Xác nhận DUYỆT yêu cầu này?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `https://localhost:7186/api/SellerRequests/${id}/approve`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("✅ Đã duyệt yêu cầu thành công!");
      fetchRequests();
    } catch (err) {
      console.error(err);
      alert("Duyệt thất bại!");
    }
  };

  const rejectRequest = async (id) => {
    if (!window.confirm("Bạn có chắc muốn TỪ CHỐI yêu cầu này?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `https://localhost:7186/api/SellerRequests/${id}/reject`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("❌ Đã từ chối yêu cầu!");
      fetchRequests();
    } catch (err) {
      console.error(err);
      alert("Từ chối thất bại!");
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const filteredRequests =
    filter === "All" ? requests : requests.filter((r) => r.status === filter);

  if (loading)
    return (
      <p className="text-center mt-5 text-gray-500">Đang tải danh sách...</p>
    );

  return (
    <div className="p-6 bg-gray-50 min-h-screen font-[Poppins]">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        Duyệt yêu cầu đối tác
      </h2>

      {/* Bộ lọc */}
      <div className="flex items-center gap-2 mb-5 ml-2">
        <FaFilter className="text-gray-600 text-lg" />
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2 text-sm font-medium text-gray-700 
                     focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white shadow-sm"
        >
          <option value="All">Tất cả</option>
          <option value="Pending">Chờ duyệt</option>
          <option value="Approved">Đã duyệt</option>
          <option value="Rejected">Từ chối</option>
        </select>
      </div>

      {/* Bảng danh sách */}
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
              <th style={thStyle}>Tên shop</th>
              <th style={thStyle}>Mô tả</th>
              <th style={thStyle}>Người gửi</th>
              <th style={thStyle}>Email</th>
              <th style={thStyle}>Ngày gửi</th>
              <th style={thStyle}>Trạng thái</th>
              <th style={thStyle}>Hành động</th>
            </tr>
          </thead>

          <tbody>
            {filteredRequests.length > 0 ? (
              filteredRequests.map((r, index) => (
                <tr key={r.requestID} style={trStyle}>
                  <td style={tdStyle}>{index + 1}</td>
                  <td style={{ ...tdStyle, fontWeight: "600" }}>{r.shopName}</td>
                  <td style={tdStyle}>{r.description || "-"}</td>
                  <td style={tdStyle}>{r.userName}</td>
                  <td style={tdStyle}>{r.email}</td>
                  <td style={tdStyle}>
                    {new Date(r.requestDate).toLocaleDateString("vi-VN")}
                  </td>
                  <td style={tdStyle}>
                    <span
                      style={{
                        padding: "4px 8px",
                        borderRadius: "12px",
                        fontWeight: 500,
                        backgroundColor:
                          r.status === "Approved"
                            ? "#d1fae5"
                            : r.status === "Rejected"
                            ? "#fee2e2"
                            : "#fef3c7",
                        color:
                          r.status === "Approved"
                            ? "#065f46"
                            : r.status === "Rejected"
                            ? "#991b1b"
                            : "#92400e",
                      }}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td style={tdStyle}>
                    {r.status === "Pending" ? (
                      <div style={{ display: "flex", justifyContent: "center", gap: "8px" }}>
                        <button
                          onClick={() => approveRequest(r.requestID)}
                          style={btnGreen}
                        >
                          <FaCheckCircle /> Duyệt
                        </button>
                        <button
                          onClick={() => rejectRequest(r.requestID)}
                          style={btnRed}
                        >
                          <FaTimesCircle /> Từ chối
                        </button>
                      </div>
                    ) : (
                      <span style={{ color: "#888", fontStyle: "italic" }}>
                        Đã xử lý
                      </span>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" style={noDataStyle}>
                  Không có yêu cầu nào.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* --- CSS inline --- */
const thStyle = {
  border: "1px solid #000",
  padding: "10px",
  textAlign: "center",
  fontWeight: 600,
};

const tdStyle = {
  border: "1px solid #000",
  padding: "8px",
  textAlign: "center",
  verticalAlign: "middle",
};

const trStyle = {
  borderBottom: "1px solid #ccc",
};

const noDataStyle = {
  border: "1px solid #000",
  padding: "12px",
  textAlign: "center",
  color: "#555",
  fontStyle: "italic",
};

const btnGreen = {
  display: "flex",
  alignItems: "center",
  gap: "4px",
  backgroundColor: "#16a34a",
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
