// src/pages/Admin/Dashboard.jsx
import React, { useEffect, useState } from "react";

const Dashboard = () => {
  const [stats, setStats] = useState([]);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 🧠 Gọi API từ backend ASP.NET
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("https://localhost:7186/api/admin/stats");
        if (!res.ok) throw new Error("Không thể tải dữ liệu từ server");
        const data = await res.json();

        // Giả sử API trả về: { totalRevenue, userCount, sellerCount, recentActivities }
        setStats([
          { title: "Tổng doanh thu", value: `₫${data.totalRevenue}`, color: "#e84118" },
          { title: "Số người dùng", value: data.userCount, color: "#0097e6" },
          { title: "Đối tác đã duyệt", value: data.sellerCount, color: "#44bd32" },
        ]);

        setRecent(data.recentActivities || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p>⏳ Đang tải dữ liệu...</p>;
  if (error) return <p style={{ color: "red" }}>❌ Lỗi: {error}</p>;

  return (
    <div>
      <h2 style={{ marginBottom: 20 }}>📈 Phân tích tổng quan</h2>

      {/* Cards thống kê */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 20,
          marginBottom: 30,
        }}
      >
        {stats.map((s, i) => (
          <div
            key={i}
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "12px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
              borderLeft: `6px solid ${s.color}`,
            }}
          >
            <h4 style={{ color: "#888", marginBottom: 5 }}>{s.title}</h4>
            <h2 style={{ color: s.color, margin: 0 }}>{s.value}</h2>
          </div>
        ))}
      </div>

      {/* Bảng hoạt động gần đây */}
      <div
        style={{
          background: "#fff",
          borderRadius: "12px",
          padding: "20px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
        }}
      >
        <h3 style={{ marginBottom: 15 }}>📋 Hoạt động gần đây</h3>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ background: "#273c75", color: "#fff" }}>
            <tr>
              <th style={th}>Người dùng</th>
              <th style={th}>Hành động</th>
              <th style={th}>Thời gian</th>
              <th style={th}>Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            {recent.length > 0 ? (
              recent.map((r, i) => (
                <tr key={i}>
                  <td style={td}>{r.userName}</td>
                  <td style={td}>{r.action}</td>
                  <td style={td}>{r.time}</td>
                  <td style={td}>{r.status}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td style={td} colSpan="4" align="center">
                  Không có hoạt động gần đây
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const th = { padding: "10px", textAlign: "left" };
const td = { padding: "10px", borderBottom: "1px solid #eee" };

export default Dashboard;
