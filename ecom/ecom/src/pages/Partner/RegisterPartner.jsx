import React, { useState, useEffect } from "react";
import axiosClient from "../../api/axiosClient";

export default function RegisterPartner() {
  const [formData, setFormData] = useState({
    userID: "",
    shopName: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // ✅ Lấy userID từ localStorage (lưu khi đăng nhập)
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user && user.userID) {
      setFormData((prev) => ({ ...prev, userID: user.userID }));
    }
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ✅ Gửi yêu cầu đăng ký đối tác
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await axiosClient.post("/SellerRequests", formData);
      setMessage(" Gửi yêu cầu đăng ký thành công! Hệ thống sẽ xét duyệt trong thời gian sớm nhất.");

      // Reset form nhưng giữ lại userID
      setFormData({
        userID: formData.userID,
        shopName: "",
        description: "",
      });
    } catch (err) {
      console.error("❌ Lỗi gửi yêu cầu:", err);
      setMessage("❌ Gửi thất bại, vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>🤝 Đăng ký trở thành đối tác</h2>
        <p style={styles.subtitle}>
          Hãy nhập thông tin cơ bản để gửi yêu cầu trở thành người bán trên nền tảng của chúng tôi.
        </p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Tên cửa hàng *</label>
            <input
              type="text"
              name="shopName"
              value={formData.shopName}
              onChange={handleChange}
              required
              style={styles.input}
              placeholder="Nhập tên cửa hàng"
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Mô tả ngắn</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              style={styles.textarea}
              placeholder="Giới thiệu ngắn về cửa hàng của bạn..."
            />
          </div>

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "⏳ Đang gửi..." : "📨 Gửi đăng ký"}
          </button>
        </form>

        {message && <p style={styles.message}>{message}</p>}
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    padding: "50px 20px",
    backgroundColor: "#f5f7fb",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "16px",
    boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
    width: "100%",
    maxWidth: "600px",
    padding: "40px",
  },
  title: {
    textAlign: "center",
    color: "#273c75",
    marginBottom: "10px",
  },
  subtitle: {
    textAlign: "center",
    color: "#555",
    marginBottom: "25px",
    fontSize: "15px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  formGroup: {
    display: "flex",
    flexDirection: "column",
  },
  label: {
    fontWeight: 600,
    marginBottom: "6px",
    color: "#333",
  },
  input: {
    padding: "10px 14px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "15px",
    outline: "none",
  },
  textarea: {
    padding: "10px 14px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "15px",
    outline: "none",
    resize: "vertical",
    minHeight: "80px",
  },
  button: {
    backgroundColor: "#273c75",
    color: "#fff",
    fontWeight: 600,
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    transition: "0.3s",
  },
  message: {
    marginTop: "20px",
    textAlign: "center",
    color: "#2f3640",
    fontWeight: 500,
  },
};
