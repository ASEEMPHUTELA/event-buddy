// client/src/axiosInstance.js
import axios from "axios";
import { baseUrl } from "../config/config";

/**
 * Build API base URL:
 * - prefer baseUrl imported from client config
 * - fallback to VITE_API_URL from Vite env
 * - default to http://localhost:5001
 * - ensure the '/api' prefix is present
 */
const rawBase =
  (typeof baseUrl === "string" && baseUrl) ||
  (import.meta && import.meta.env && import.meta.env.VITE_API_URL) ||
  "http://localhost:5001";

const API_BASE = rawBase.endsWith("/api")
  ? rawBase.replace(/\/+$/, "") // remove trailing slash if any
  : `${rawBase.replace(/\/+$/, "")}/api`;

const axiosInstance = axios.create({
  baseURL: API_BASE,
  withCredentials: true, // important so browser sends/receives auth cookies
  timeout: 10000, // 10s timeout (safe default)
});

export default axiosInstance;



