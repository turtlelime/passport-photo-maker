import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({
  base: '/passport-photo-maker/',
  plugins: [react()],
  server: { strictPort: true },
});
