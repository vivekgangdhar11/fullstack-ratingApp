import axios from "axios";

const API_URL = "http://localhost:5000/api";

// Create axios instance with base configuration
const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add token to requests if it exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const authService = {
  login: async (credentials) => {
    const response = await api.post("/users/login", credentials);
    return response.data;
  },

  register: async (userData) => {
    const response = await api.post("/users/register", userData);
    return response.data;
  },

  updatePassword: async (passwords) => {
    const response = await api.put("/users/password", passwords);
    return response.data;
  },
};

const userService = {
  getDashboardStats: async () => {
    const response = await api.get("/users/dashboard/stats");
    return response.data;
  },

  listUsers: async (filters) => {
    const response = await api.get("/users/list", { params: filters });
    return response.data;
  },
};

const storeService = {
  createStore: async (storeData) => {
    const response = await api.post("/stores", storeData);
    return response.data;
  },

  listStores: async (filters) => {
    const response = await api.get("/stores", { params: filters });
    return response.data;
  },

  getStoreDetails: async (id) => {
    const response = await api.get(`/stores/${id}`);
    return response.data;
  },

  getStoreStats: async () => {
    const response = await api.get("/stores/owner/stats");
    return response.data;
  },
};

const ratingService = {
  submitRating: async (ratingData) => {
    const response = await api.post("/ratings", ratingData);
    return response.data;
  },

  getUserRatings: async () => {
    const response = await api.get("/ratings/user");
    return response.data;
  },
};

export { authService, userService, storeService, ratingService };
