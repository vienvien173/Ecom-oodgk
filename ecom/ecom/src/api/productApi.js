import axiosClient from "./axiosClient";


const productApi = {
  // 🔹 Lấy toàn bộ sản phẩm (GET /api/Product)
  getAll: () => axiosClient.get("/Product"),

  // 🔹 Lấy chi tiết sản phẩm theo ID (GET /api/Product/{id})
  getById: (id) => axiosClient.get(`/Product/${id}`),

  // 🔹 Thêm sản phẩm mới (POST /api/Product)
  create: (data) => axiosClient.post("/Product", data),

  // 🔹 Cập nhật sản phẩm (PUT /api/Product/{id})
  update: (id, data) => axiosClient.put(`/Product/${id}`, data),

  // 🔹 Xóa sản phẩm (DELETE /api/Product/{id})
  delete: (id) => axiosClient.delete(`/Product/${id}`),

  // ====================== ProductImage ======================
  // 🔹 Lấy ảnh theo productID (nếu cần hiển thị)
  getImagesByProduct: (productId) => axiosClient.get(`/ProductImage?productId=${productId}`),

  // 🔹 Thêm ảnh cho sản phẩm (POST /api/ProductImage)
  addImage: (productImage) => axiosClient.post("/ProductImage", productImage),

  // 🔹 Xóa ảnh sản phẩm (DELETE /api/ProductImage/{id})
  deleteImage: (imageId) => axiosClient.delete(`/ProductImage/${imageId}`),

  // 🔹 Upload nhiều ảnh — tự động convert file thành Base64 (DataURL)
  uploadFilesAsDataUrl: async (productId, files) => {
    const results = [];
    for (const file of files) {
      const dataUrl = await fileToDataUrl(file);
      const res = await axiosClient.post("/ProductImage", {
        productID: productId,
        imageUrl: dataUrl,
      });
      results.push(res.data);
    }
    return results;
  },
};

// ====================== Helper ======================
function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default productApi;
