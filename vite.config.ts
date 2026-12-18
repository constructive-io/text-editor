import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { draftsDevServer } from "./src/local-companion.ts";

export default defineConfig({
  plugins: [react(), tailwindcss(), draftsDevServer()],
  // Source-distributed Workspace panes are lazy imports, outside Vite's initial
  // scan. Prebundle their Blocks imports so nested CommonJS (cmdk's external
  // store shim, for example) is converted before a pane reaches the browser.
  optimizeDeps: {
    include: [
      "@constructive-io/ui",
      "@constructive-io/ui/badge",
      "@constructive-io/ui/button",
      "@constructive-io/ui/card",
      "@constructive-io/ui/collapsible",
      "@constructive-io/ui/command",
      "@constructive-io/ui/dialog",
      "@constructive-io/ui/input",
      "@constructive-io/ui/kbd",
      "@constructive-io/ui/select",
      "@constructive-io/ui/separator",
      "@constructive-io/ui/sheet",
      "@constructive-io/ui/spinner",
      "@constructive-io/ui/stack",
      "@constructive-io/ui/tabs",
      "@constructive-io/ui/textarea",
      "@constructive-io/ui/tooltip",
      "@constructive-io/ui/workspace-kit",
    ],
  },
  resolve: {
    dedupe: ["react", "react-dom", "@constructive-workspace/core"],
  },
});
