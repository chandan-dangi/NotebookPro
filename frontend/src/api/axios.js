// apiService.js
import axios from "axios";
const apiService = axios.create({
  baseURL: "http://localhost:8000/api", // Use environment variables
  // timeout: 10000, Optional: Request timeout
  withCredentials: true, //Include cookies with requests
  headers: { "X-Custom-Header": "foobar" },
});
export default apiService;
