// client/vite.config.js
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import path from "path";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      // ensure imports of '@mui/styled-engine' resolve to the MUI package (NOT to emotion)
      "@mui/styled-engine": path.resolve(
        __dirname,
        "node_modules/@mui/styled-engine"
      ),
      // (do NOT alias '@mui/styled-engine' to '@emotion/styled' — that caused the errors)
    },
  },
  optimizeDeps: {
    include: [
      "@emotion/react",
      "@emotion/styled",
      "@mui/material",
      "@mui/system",
      "@mui/styled-engine",
    ],
  },
  server: {
    host: true,
  },
});
