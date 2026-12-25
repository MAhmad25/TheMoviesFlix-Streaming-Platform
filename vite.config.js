import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(({ command }) => ({
  plugins: [react()],
  resolve: {
    alias: [
      {
        find: /^react-scan$/,
        replacement:
          command === "serve"
            ? "react-scan"
            : path.resolve(__dirname, "./src/utils/reactScanStub.js"),
      },
      { find: "@/components", replacement: path.resolve(__dirname, "./src/Components") },
      { find: "@/Components", replacement: path.resolve(__dirname, "./src/Components") },
      { find: "@", replacement: path.resolve(__dirname, "./src") },
    ],
  },
  server: {
    // Bind to all network interfaces so the dev server is reachable
    // from other devices on the local LAN (phones, tablets, etc.)
    host: "0.0.0.0",
    port: 5173,
    allowedHosts: true,
    strictPort: true,
  },
}));
