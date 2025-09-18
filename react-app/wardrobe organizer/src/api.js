import axios from "axios";
const api = axios.create({ baseURL: "/" }); // Vite proxy will handle /api
export default api;
