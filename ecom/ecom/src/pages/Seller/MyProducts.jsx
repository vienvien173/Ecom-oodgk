import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";

export default function SellerProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const [form, setForm] = useState({
    productName: "",
    description: "",
    price: "",
    stock: "",
    categoryID: "",
  });

  const token = localStorage.getItem("token");

  // 🟢 Lấy danh sách sản phẩm của seller
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await axios.get("https://localhost:7186/api/SellerProducts", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(res.data);
    } catch (err) {
      console.error("❌ Lỗi tải sản phẩm:", err);
      alert("Không thể tải danh sách sản phẩm!");
    } finally {
      setLoading(false);
    }
  };

  // 🟡 Lấy danh mục sản phẩm
  const fetchCategories = async () => {
    try {
      const res = await axios.get("https://localhost:7186/api/Categories", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCategories(res.data);
    } catch (err) {
      console.error("❌ Lỗi tải danh mục:", err);
    }
  };

  // 🟢 Thêm hoặc cập nhật sản phẩm
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        await axios.put(
          `https://localhost:7186/api/SellerProducts/${editingProduct.productID}`,
          form,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        alert("✅ Cập nhật sản phẩm thành công!");
      } else {
        await axios.post("https://localhost:7186/api/SellerProducts", form, {
          headers: { Authorization: `Bearer ${token}` },
        });
        alert("✅ Thêm sản phẩm mới thành công!");
      }
      setShowForm(false);
      setEditingProduct(null);
      fetchProducts();
    } catch (err) {
      console.error("❌ Lỗi lưu sản phẩm:", err);
      alert("Không thể lưu sản phẩm!");
    }
  };

  // 🗑️ Xóa sản phẩm
  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa sản phẩm này?")) return;
    try {
      await axios.delete(`https://localhost:7186/api/SellerProducts/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("🗑️ Xóa sản phẩm thành công!");
      fetchProducts();
    } catch (err) {
      console.error("❌ Lỗi xóa:", err);
      alert("Không thể xóa sản phẩm!");
    }
  };

  // 🟢 Khi mở form chỉnh sửa
  const handleEdit = (p) => {
    setEditingProduct(p);
    setForm({
      productName: p.productName,
      description: p.description,
      price: p.price,
      stock: p.stock,
      categoryID: p.categoryID,
    });
    setShowForm(true);
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  if (loading) return <p className="text-center mt-6">Đang tải dữ liệu...</p>;

  return (
    <div className="p-6 bg-gray-50 min-h-screen font-[Poppins]">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">📦 Quản lý sản phẩm</h2>
        <button
          onClick={() => {
            setShowForm(!showForm);
            setEditingProduct(null);
            setForm({ productName: "", description: "", price: "", stock: "", categoryID: "" });
          }}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
        >
          <FaPlus /> {showForm ? "Đóng" : "Thêm sản phẩm"}
        </button>
      </div>

      {/* FORM THÊM/SỬA */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-gray-300 rounded-lg shadow-md p-6 mb-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-medium mb-1">Tên sản phẩm</label>
              <input
                type="text"
                value={form.productName}
                onChange={(e) => setForm({ ...form, productName: e.target.value })}
                className="border border-gray-300 rounded-md px-3 py-2 w-full"
                required
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Danh mục</label>
              <select
                value={form.categoryID}
                onChange={(e) => setForm({ ...form, categoryID: e.target.value })}
                className="border border-gray-300 rounded-md px-3 py-2 w-full"
                required
              >
                <option value="">-- Chọn danh mục --</option>
                {categories.map((c) => (
                  <option key={c.categoryID} value={c.categoryID}>
                    {c.categoryName}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-medium mb-1">Giá</label>
              <input
                type="number"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="border border-gray-300 rounded-md px-3 py-2 w-full"
                required
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Số lượng tồn kho</label>
              <input
                type="number"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
                className="border border-gray-300 rounded-md px-3 py-2 w-full"
                required
              />
            </div>
            <div className="md:col-span-2">
              <label className="block font-medium mb-1">Mô tả</label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="border border-gray-300 rounded-md px-3 py-2 w-full h-24 resize-none"
              />
            </div>
          </div>

          <div className="flex justify-end mt-4">
            <button
              type="submit"
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md font-medium"
            >
              {editingProduct ? "Lưu thay đổi" : "Thêm sản phẩm"}
            </button>
          </div>
        </form>
      )}

      {/* BẢNG SẢN PHẨM */}
      <div className="overflow-x-auto bg-white border border-black rounded-lg shadow">
        <table className="min-w-full border border-black border-collapse text-sm text-left">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="border border-black px-4 py-3 text-center">STT</th>
              <th className="border border-black px-4 py-3">Tên sản phẩm</th>
              <th className="border border-black px-4 py-3">Danh mục</th>
              <th className="border border-black px-4 py-3 text-right">Giá</th>
              <th className="border border-black px-4 py-3 text-center">Tồn kho</th>
              <th className="border border-black px-4 py-3 text-center">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {products.length > 0 ? (
              products.map((p, index) => (
                <tr key={p.productID} className="hover:bg-gray-50 border border-black">
                  <td className="border border-black px-4 py-2 text-center">{index + 1}</td>
                  <td className="border border-black px-4 py-2">{p.productName}</td>
                  <td className="border border-black px-4 py-2">{p.categoryName}</td>
                  <td className="border border-black px-4 py-2 text-right">
                    {p.price?.toLocaleString("vi-VN")} ₫
                  </td>
                  <td className="border border-black px-4 py-2 text-center">{p.stock}</td>
                  <td className="border border-black px-4 py-2 text-center">
                    <button
                      onClick={() => handleEdit(p)}
                      className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded-md mr-2"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => handleDelete(p.productID)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center py-4 text-gray-500 border border-black">
                  Không có sản phẩm nào.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
