import axios, { AxiosInstance } from "axios";
import { getkvstore } from "../valuestorage/kvstorage";

const api: AxiosInstance = axios.create({
  baseURL: "",
  timeout: 10000, // milliseconds
  headers: {
    "Content-Type": "application/json",
    // Add any other default headers here
  },
});

// Request interceptor to add authorization token or other headers
api.interceptors.request.use(
  (config) => {
    // const token = localStorage.getItem("authToken");
    const token = getkvstore({ key: "AUTH_TOKEN" });
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Response interceptor to handle responses and errors globally
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle errors globally, e.g., logging, showing notifications, etc.
    console.error("API Error:", error.response || error.message);
    return Promise.reject(error);
  },
);

export default api;
