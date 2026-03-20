import React, { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock } from "react-icons/fa";
import logo from "../../assets/logo.png";
import { AuthContext } from "../../context/AuthContext";
import userAPI from "../../api/userApi"; // ✅ API thật từ backend

export default function Login() {
  const { user, setUser } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // ✅ Nếu đã có user → tự điều hướng theo role
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      redirectByRole(storedUser.role);
    } else if (user) {
      redirectByRole(user.role);
    }
  }, [user]);

  // ✅ Hàm điều hướng theo vai trò
  const redirectByRole = (role) => {
    switch (role) {
      case "Admin":
        navigate("/admin/dashboard");
        break;
      case "Seller":
        navigate("/seller");
        break;
      default:
        navigate("/customer");
    }
  };

  // 🚀 Xử lý đăng nhập
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Vui lòng nhập đầy đủ email và mật khẩu!");
      return;
    }

    try {
      setLoading(true);
      const res = await userAPI.login({ email, password });

      // ✅ Kiểm tra response backend
      // Backend trả về dạng:
      // {
      //   message: "Đăng nhập thành công!",
      //   token: "...",
      //   user: { userID, fullName, email, role }
      // }
      const { token, user } = res.data;

      if (!user) {
        alert("Phản hồi không hợp lệ từ server!");
        return;
      }

      // ✅ Lưu token và user
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      // ✅ Cập nhật AuthContext
      setUser(user);

      alert("🎉 Đăng nhập thành công!");
      redirectByRole(user.role);
    } catch (err) {
      console.error("❌ Login error:", err);
      alert(err.response?.data?.message || "Sai tài khoản hoặc mật khẩu!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #e0f7fa, #f8f9ff)",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "40px",
          borderRadius: "20px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
          width: "380px",
          textAlign: "center",
        }}
      >
        <div style={{ width: 100, height: 100, margin: "0 auto 10px" }}>
          <img
            src={logo}
            alt="Logo"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              borderRadius: "50%",
            }}
          />
        </div>

        <h2 style={{ fontWeight: 700, marginBottom: 5 }}>ĐĂNG NHẬP</h2>
        <p style={{ textAlign: "left", color: "#999", marginBottom: 15 }}>
          Nhập email và mật khẩu của bạn
        </p>

        <form onSubmit={handleSubmit}>
          <InputField
            icon={<FaEnvelope color="#888" />}
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <InputField
            icon={<FaLock color="#888" />}
            type="password"
            placeholder="Mật khẩu"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 25,
            }}
          >
            <label style={{ display: "flex", alignItems: "center" }}>
              <input
                type="checkbox"
                checked={remember}
                onChange={() => setRemember(!remember)}
                style={{ accentColor: "#FFD54F", marginRight: 6 }}
              />
              Ghi nhớ tài khoản
            </label>
            <a
              href="#"
              style={{ color: "#FF7043", fontWeight: 500, fontSize: 14 }}
            >
              Quên mật khẩu?
            </a>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              background: loading
                ? "#ccc"
                : "linear-gradient(90deg, #4a90e2, #5563DE)",
              color: "#fff",
              padding: "12px",
              border: "none",
              borderRadius: "12px",
              fontSize: "16px",
              fontWeight: 600,
              cursor: loading ? "not-allowed" : "pointer",
              transition: "0.3s",
            }}
          >
            {loading ? "Đang đăng nhập..." : "Đăng nhập"}
          </button>
        </form>

        <p style={{ marginTop: 25, fontSize: 14 }}>
          Bạn chưa có tài khoản?{" "}
          <button
            onClick={() => navigate("/register")}
            style={{
              background: "none",
              border: "none",
              color: "#4a90e2",
              fontWeight: 500,
              cursor: "pointer",
              padding: 0,
            }}
          >
            Đăng ký
          </button>
        </p>
      </div>
    </div>
  );
}

// 🔹 Component Input Field
const InputField = ({ icon, type, placeholder, value, onChange }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      border: "1px solid #ddd",
      borderRadius: "12px",
      padding: "10px 15px",
      marginBottom: 15,
    }}
  >
    {icon}
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required
      style={{
        flex: 1,
        border: "none",
        outline: "none",
        marginLeft: 10,
        fontSize: 15,
      }}
    />
  </div>
);
