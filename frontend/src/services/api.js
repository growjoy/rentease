import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // ← Pastikan port benar
});

export const setAuthToken = (token) => {
  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    localStorage.setItem("token", token);
  } else {
    delete api.defaults.headers.common["Authorization"];
    localStorage.removeItem("token");
  }
};

// Set token saat app dimulai
const token = localStorage.getItem("token");
if (token) {
  setAuthToken(token);
}

export default api;