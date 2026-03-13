import path from "node:path";
import { fileURLToPath } from "node:url";

import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      {
        find: /^~(.+)/,
        replacement: path.join(__dirname, "node_modules/$1"),
      },
      {
        find: /^@\/(.+)/,
        replacement: path.join(__dirname, "src/$1"),
      },
    ],
  },
  server: {
    port: 5174,
  },
  preview: {
    port: 5174,
  },
});
