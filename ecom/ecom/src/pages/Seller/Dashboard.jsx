import React, { useEffect, useState } from "react";
import productApi from "../../api/productApi";
import categoryApi from "../../api/categoryApi";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function Dashboard() {
  const [stats, setStats] = useState({
    products: 0,
    categories: 0,
    orders: 0,
    revenue: 0,
  });
  const [chartData, setChartData] = useState([]);

  // 🔹 Giả lập dữ liệu doanh thu để hiển thị biểu đồ
  const mockRevenueData = [
    { month: "Th1", revenue: 12 },
    { month: "Th2", revenue: 18 },
    { month: "Th3", revenue: 25 },
    { month: "Th4", revenue: 30 },
    { month: "Th5", revenue: 22 },
    { month: "Th6", revenue: 40 },
  ];

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [productRes, categoryRes] = await Promise.all([
        productApi.getAll(),
        categoryApi.getAll(),
      ]);

      setStats({
        products: productRes.data?.length || 0,
        categories: categoryRes.data?.length || 0,
        orders: 12, // placeholder
        revenue: 13500000, // placeholder (VNĐ)
      });

      setChartData(mockRevenueData);
    } catch (err) {
      console.error("❌ Lỗi tải dữ liệu thống kê:", err);
    }
  };

  return (
    <div
      style={{
        maxWidth: "1100px",
        margin: "40px auto",
        background: "#fff",
        borderRadius: "12px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        padding: "30px 40px",
      }}
    >
      <h2 style={{ color: "#273c75", textAlign: "center", marginBottom: 40 }}>
        📊 Bảng điều khiển người bán
      </h2>

      {/* ==== Thống kê tổng quan ==== */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          marginBottom: "40px",
        }}
      >
        <StatCard
          title="Sản phẩm"
          value={stats.products}
          color="#4cd137"
          icon="📦"
        />
        <StatCard
          title="Danh mục"
          value={stats.categories}
          color="#487eb0"
          icon="🗂️"
        />
        <StatCard
          title="Đơn hàng"
          value={stats.orders}
          color="#e1b12c"
          icon="🧾"
        />
        <StatCard
          title="Doanh thu"
          value={stats.revenue.toLocaleString("vi-VN") + " ₫"}
          color="#e84118"
          icon="💰"
        />
      </div>

      {/* ==== Biểu đồ doanh thu ==== */}
      <div
        style={{
          background: "#f9f9ff",
          borderRadius: "10px",
          padding: "20px",
          boxShadow: "inset 0 0 5px rgba(0,0,0,0.05)",
        }}
      >
        <h3 style={{ textAlign: "center", marginBottom: 20, color: "#273c75" }}>
          📈 Biểu đồ doanh thu 6 tháng gần đây
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="revenue" fill="#273c75" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

// ====== Component thẻ thống kê nhỏ ======
function StatCard({ title, value, color, icon }) {
  return (
    <div
      style={{
        background: "#f0f4ff",
        borderRadius: "12px",
        padding: "20px 25px",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "center",
        borderLeft: `6px solid ${color}`,
        boxShadow: "0 3px 8px rgba(0,0,0,0.05)",
      }}
    >
      <span style={{ fontSize: "22px" }}>{icon}</span>
      <h3 style={{ color: "#273c75", margin: "8px 0 4px" }}>{title}</h3>
      <strong style={{ fontSize: "20px", color }}>{value}</strong>
    </div>
  );
}
