import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({
  base: "/Wordwise-Showcase/",
  plugins: [react()],
  publicDir: false,
  build: { sourcemap: false },
  server: {
    hmr: false,
    headers: {
      "Content-Security-Policy":
        "default-src 'self';connect-src 'self' ws://127.0.0.1:*;img-src 'self' data:;style-src 'self' 'unsafe-inline';object-src 'none';base-uri 'self'",
    },
  },
});
