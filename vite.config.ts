import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],

  // Tauri oczekuje stałego portu i nie powinno czyścić ekranu CLI.
  clearScreen: false,
  server: {
    port: 1420,
    strictPort: true,
    watch: {
      // src-tauri jest projektem Rust — nie obserwujemy go z Vite.
      ignored: ["**/src-tauri/**"],
    },
  },
});
