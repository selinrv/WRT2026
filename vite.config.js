import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [reactRouter(), tailwindcss()],
  server: {
    host: true,          // allow access via LAN / custom domain
    port: 3001,          // your dev port
    allowedHosts: ["wrt2026.com.ua"],
    hmr: {
      protocol: "ws",    // use "wss" if site is HTTPS
      host: "wrt2026.com.ua",
      port: 3001,
    },
    fs: {
      // The dev server hands out any file under the project root, so without
      // this /uploads/reviews/<id>_review_1.docx would download for anyone,
      // skipping the admin check in /admin/reviews/:paperId/:number.
      // Setting deny replaces Vite's defaults, so the first four repeat them.
      deny: [".env", ".env.*", "*.{crt,pem}", "**/.git/**", "**/uploads/reviews/**"],
    },
  },
});
