import axios from "axios";

const axiosClient = axios.create({
  baseURL: "https://localhost:7186/api",
  headers: {
    "Content-Type": "application/json",
  },

});


axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.error("API Error:", error.response.data);
      if (error.response.status === 401) {
        console.warn("⚠️ Token hết hạn hoặc không hợp lệ. Đăng xuất...");
        localStorage.removeItem("token");
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

export default axiosClient;
