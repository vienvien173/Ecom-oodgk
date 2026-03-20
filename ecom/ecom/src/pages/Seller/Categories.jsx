import React, { useEffect, useState } from "react";
import categoryApi from "../../api/categoryApi";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [editing, setEditing] = useState(null);
  const [newCategory, setNewCategory] = useState({
    categoryName: "",
    description: "",
  });
  const [loading, setLoading] = useState(false);

  // 🔹 Lấy danh mục khi load trang
  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await categoryApi.getAll();
      setCategories(res.data || []);
    } catch (err) {
      console.error("❌ Lỗi tải danh mục:", err);
      alert("Không thể tải danh mục!");
    }
  };

  // 🔹 Xử lý nhập liệu
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewCategory((prev) => ({ ...prev, [name]: value }));
  };

  // 🔹 Thêm danh mục
  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newCategory.categoryName.trim()) {
      alert("Vui lòng nhập tên danh mục!");
      return;
    }
    try {
      setLoading(true);
      await categoryApi.create(newCategory);
      await fetchCategories();
      setNewCategory({ categoryName: "", description: "" });
      alert("✅ Thêm danh mục thành công!");
    } catch (err) {
      console.error("❌ Lỗi thêm danh mục:", err);
      alert("Không thể thêm danh mục!");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Bắt đầu chỉnh sửa
  const handleEditClick = (cate) => {
    setEditing(cate.categoryID);
    setNewCategory({
      categoryName: cate.categoryName,
      description: cate.description,
    });
  };

  // 🔹 Lưu chỉnh sửa
  const handleSaveEdit = async () => {
    try {
      setLoading(true);
      await categoryApi.update(editing, newCategory);
      await fetchCategories();
      setEditing(null);
      setNewCategory({ categoryName: "", description: "" });
      alert("✅ Cập nhật danh mục thành công!");
    } catch (err) {
      console.error("❌ Lỗi cập nhật:", err);
      alert("Không thể cập nhật danh mục!");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Hủy chỉnh sửa
  const handleCancelEdit = () => {
    setEditing(null);
    setNewCategory({ categoryName: "", description: "" });
  };

  // 🔹 Xóa danh mục
  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa danh mục này?")) return;
    try {
      await categoryApi.delete(id);
      await fetchCategories();
      alert("🗑️ Đã xóa danh mục!");
    } catch (err) {
      console.error("❌ Lỗi xóa:", err);
      alert("Không thể xóa danh mục!");
    }
  };

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "40px auto",
        background: "#fff",
        borderRadius: "12px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        padding: "30px 40px",
      }}
    >
      <h2 style={{ color: "#273c75", textAlign: "center", marginBottom: 30 }}>
        🗂️ Quản lý danh mục
      </h2>

      {/* Form thêm / sửa danh mục */}
      <form
        onSubmit={editing ? (e) => e.preventDefault() : handleAdd}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          marginBottom: "25px",
        }}
      >
        <input
          type="text"
          name="categoryName"
          placeholder="Tên danh mục..."
          value={newCategory.categoryName}
          onChange={handleChange}
          required
          style={inputStyle}
        />
        <textarea
          name="description"
          placeholder="Mô tả (tùy chọn)"
          value={newCategory.description}
          onChange={handleChange}
          style={{ ...inputStyle, minHeight: "70px" }}
        />

        {editing ? (
          <div style={{ display: "flex", gap: 10 }}>
            <button
              type="button"
              onClick={handleSaveEdit}
              disabled={loading}
              style={btnPrimary}
            >
              💾 Lưu
            </button>
            <button type="button" onClick={handleCancelEdit} style={btnCancel}>
              ❌ Hủy
            </button>
          </div>
        ) : (
          <button type="submit" disabled={loading} style={btnPrimary}>
            ➕ Thêm danh mục
          </button>
        )}
      </form>

      {/* Danh sách danh mục */}
      <table style={tableStyle}>
        <thead>
          <tr style={{ background: "#f0f4ff" }}>
            <th style={thStyle}>#</th>
            <th style={thStyle}>Tên danh mục</th>
            <th style={thStyle}>Mô tả</th>
            <th style={thStyle}>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {categories.length === 0 ? (
            <tr>
              <td colSpan="4" style={{ textAlign: "center", padding: 20 }}>
                (Chưa có danh mục nào)
              </td>
            </tr>
          ) : (
            categories.map((c, index) => (
              <tr key={c.categoryID}>
                <td style={tdStyle}>{index + 1}</td>
                <td style={tdStyle}>{c.categoryName}</td>
                <td style={tdStyle}>{c.description || "-"}</td>
                <td style={{ ...tdStyle, textAlign: "center" }}>
                  <button
                    onClick={() => handleEditClick(c)}
                    style={btnEdit}
                    disabled={loading}
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => handleDelete(c.categoryID)}
                    style={btnDelete}
                    disabled={loading}
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

// ===== CSS Styles =====
const inputStyle = {
  padding: "10px 12px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  outline: "none",
  fontSize: "15px",
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  fontSize: "15px",
};
const thStyle = {
  textAlign: "left",
  padding: "10px",
  borderBottom: "1px solid #ddd",
  color: "#273c75",
};
const tdStyle = {
  padding: "10px",
  borderBottom: "1px solid #eee",
};

const btnPrimary = {
  background: "#273c75",
  color: "#fff",
  border: "none",
  padding: "10px 16px",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: 600,
};

const btnCancel = {
  background: "#ccc",
  color: "#333",
  border: "none",
  padding: "10px 16px",
  borderRadius: "8px",
  cursor: "pointer",
};

const btnEdit = {
  background: "#4cd137",
  color: "#fff",
  border: "none",
  padding: "6px 10px",
  borderRadius: "6px",
  cursor: "pointer",
  marginRight: "6px",
};
const btnDelete = {
  background: "#e84118",
  color: "#fff",
  border: "none",
  padding: "6px 10px",
  borderRadius: "6px",
  cursor: "pointer",
};
