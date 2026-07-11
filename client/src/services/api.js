import axios from "axios";

const api = axios.create({
  baseURL: "https://job-portal-zpuc.onrender.com/api",
});

export default api;