import axios from "axios";

const api = axios.create({ baseURL: "https://lecture-notes-backend-phhy.onrender.com/api" });

// Attach the JWT to every request automatically, if we have one.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const authService = {
  register: (data) => api.post("/auth/register", data),
  login: (data) => api.post("/auth/login", data),
};

export const lectureService = {
  upload: (formData, onUploadProgress) =>
    api.post("/lecture/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
      onUploadProgress,
    }),
  getAll: () => api.get("/lectures"),
  getById: (id) => api.get(`/lecture/${id}`),
  remove: (id) => api.delete(`/lecture/${id}`),
};

export default api;
