import axiosClient from "./axiosClient";

const authApi = {
  register: (data) => axiosClient.post("https://localhost:7186/api/auth/register", data),
  login: (data) => axiosClient.post("https://localhost:7186/api/auth/login", data),
};

export default authApi;
