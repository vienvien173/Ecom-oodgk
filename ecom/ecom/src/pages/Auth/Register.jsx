import React, { useState } from "react";
import { FaEnvelope, FaLock, FaUser } from "react-icons/fa";
import logo from "../../assets/logo.png";
import userAPI from "../../api/userApi"; // ✅ Gọi API backend thật

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [agree, setAgree] = useState(false);
  const [strength, setStrength] = useState("");
  const [loading, setLoading] = useState(false);

  // 🧠 Kiểm tra độ mạnh mật khẩu
  const checkPasswordStrength = (value) => {
    setPassword(value);

    const strongRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    const mediumRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{6,}$/;

    if (strongRegex.test(value)) setStrength("Mạnh ✅");
    else if (mediumRegex.test(value)) setStrength("Trung bình ⚠️");
    else setStrength("Yếu ❌");
  };

  // 🚀 Gửi dữ liệu tới backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!agree) return alert("Bạn phải đồng ý với điều khoản!");
    if (password !== confirm) return alert("Mật khẩu xác nhận không khớp!");

    const strongRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!strongRegex.test(password))
      return alert(
        "Mật khẩu phải có ít nhất 8 ký tự, bao gồm chữ hoa, chữ thường, số và ký tự đặc biệt!"
      );

    try {
      setLoading(true);

      // ✅ Gọi API backend
      const res = await userAPI.register({
        fullName: name,
        email,
        password,
      });

      alert("🎉 Đăng ký thành công!");
      console.log("📦 Server Response:", res.data);
      window.location.href = "/login";
    } catch (err) {
      console.error("❌ Register error:", err);
      alert(err.response?.data || "Lỗi đăng ký!");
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
          width: "400px",
          textAlign: "center",
        }}
      >
        {/* Logo */}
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

        <h2 style={{ fontWeight: 700, marginBottom: 5 }}>ĐĂNG KÝ</h2>
        <p style={{ textAlign: "left", color: "#999", marginBottom: 15 }}>
          Điền thông tin để tạo tài khoản
        </p>

        <form onSubmit={handleSubmit}>
          <InputField
            icon={<FaUser color="#888" />}
            type="text"
            placeholder="Họ và tên"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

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
            onChange={(e) => checkPasswordStrength(e.target.value)}
          />

          {password && (
            <p
              style={{
                textAlign: "left",
                margin: "5px 0 15px",
                color:
                  strength === "Mạnh ✅"
                    ? "green"
                    : strength === "Trung bình ⚠️"
                    ? "orange"
                    : "red",
                fontWeight: 600,
                fontSize: "14px",
              }}
            >
              Độ mạnh mật khẩu: {strength}
            </p>
          )}

          <InputField
            icon={<FaLock color="#888" />}
            type="password"
            placeholder="Xác nhận mật khẩu"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
          />

          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: 25,
              justifyContent: "flex-start",
            }}
          >
            <input
              type="checkbox"
              checked={agree}
              onChange={() => setAgree(!agree)}
              style={{ accentColor: "#FFD54F", marginRight: 8 }}
            />
            <label style={{ fontSize: 14, color: "#555" }}>
              Tôi đồng ý với các{" "}
              <a href="#" style={{ color: "#4a90e2", fontWeight: 500 }}>
                điều khoản & chính sách
              </a>
            </label>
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
            {loading ? "Đang xử lý..." : "Đăng ký"}
          </button>
        </form>

        <p style={{ marginTop: 25, fontSize: 14 }}>
          Bạn đã có tài khoản?{" "}
          <a href="/login" style={{ color: "#4a90e2", fontWeight: 500 }}>
            Đăng nhập
          </a>
        </p>
      </div>
    </div>
  );
}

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
