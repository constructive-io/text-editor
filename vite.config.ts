import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { draftsDevServer } from "./src/local-companion.ts";

export default defineConfig({
  plugins: [react(), tailwindcss(), draftsDevServer()],
  resolve: {
    dedupe: ["react", "react-dom", "@constructive-workspace/core"],
  },
});
