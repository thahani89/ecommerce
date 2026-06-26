import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
});

API.interceptors.request.use((config) => {

  const token = localStorage.getItem("access");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
    console.log("✓ Using JWT token for request:", config.url);
  } else {
    console.warn("⚠ No JWT token found in localStorage - request to", config.url, "will be unauthenticated");
  }

  return config;
});

export default API;