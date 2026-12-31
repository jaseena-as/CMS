import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Request interceptor: attach access token
api.interceptors.request.use((config) => {
  const storedAuth = localStorage.getItem("auth");
  if (storedAuth) {
    const { access } = JSON.parse(storedAuth);
    if (access) config.headers.Authorization = `Bearer ${access}`;
  }
  return config;
});

// Response interceptor: handle 401 (expired access token)
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // If access token expired
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const storedAuth = localStorage.getItem("auth");
      if (storedAuth) {
        const { refresh } = JSON.parse(storedAuth);
        try {
          // Call your backend refresh endpoint
          const response = await axios.post(
            `${API_BASE_URL}/auth/refresh/`,
            { refresh }
          );

          const newAccess = response.data.access;
          // Update localStorage
          const authData = JSON.parse(storedAuth);
          authData.access = newAccess;
          localStorage.setItem("auth", JSON.stringify(authData));

          // Update Authorization header and retry original request
          originalRequest.headers.Authorization = `Bearer ${newAccess}`;
          return api(originalRequest);
        } catch (refreshError) {
          // Refresh token invalid or expired → force logout
          localStorage.removeItem("auth");
          window.location.href = "/"; // redirect to login
          return Promise.reject(refreshError);
        }
      }
    }

    return Promise.reject(error);
  }
);

export default api;
