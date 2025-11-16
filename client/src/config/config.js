// client/src/config/config.js
// Use Vite env var if provided, otherwise default to localhost:5001
export const baseUrl =
  import.meta?.env?.VITE_REACT_APP_BASE_URL ?? "http://localhost:5001";
