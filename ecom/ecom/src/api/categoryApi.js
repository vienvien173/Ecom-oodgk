// src/api/categoryApi.js
import axios from "axios";

const API_BASE_URL = "https://localhost:7186/api/Category"; // ⚙️ URL backend của bạn

const categoryApi = {
  // Lấy tất cả danh mục
  getAll: async () => {
    try {
      const res = await axios.get(API_BASE_URL);
      return res;
    } catch (err) {
      console.error(" Lỗi lấy danh mục:", err);
      throw err;
    }
  },

  // Lấy danh mục theo ID
  getById: async (id) => {
    try {
      const res = await axios.get(`${API_BASE_URL}/${id}`);
      return res;
    } catch (err) {
      console.error(" Lỗi lấy danh mục theo ID:", err);
      throw err;
    }
  },

  // Thêm mới danh mục
  create: async (data) => {
    try {
      const res = await axios.post(API_BASE_URL, data);
      return res;
    } catch (err) {
      console.error("Lỗi thêm danh mục:", err);
      throw err;
    }
  },

  // Cập nhật danh mục
  update: async (id, data) => {
    try {
      const res = await axios.put(`${API_BASE_URL}/${id}`, data);
      return res;
    } catch (err) {
      console.error(" Lỗi cập nhật danh mục:", err);
      throw err;
    }
  },

  // Xóa danh mục
  delete: async (id) => {
    try {
      const res = await axios.delete(`${API_BASE_URL}/${id}`);
      return res;
    } catch (err) {
      console.error("Lỗi xóa danh mục:", err);
      throw err;
    }
  },
};

export default categoryApi;
