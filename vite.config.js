/* =====================================================================
   vite.config.js  —  BUILD SETTINGS
   =====================================================================
   - react()        lets Vite understand JSX (the HTML-like code in .jsx files)
   - tailwindcss()  turns the Tailwind class names you use into real CSS
   - base: "./"     makes the built site work from any folder or sub-path,
                    for example https://<you>.github.io/portfolio/
   - two pages      index.html (the portfolio) and inbox.html (your
                    private chat inbox) are both built
   ===================================================================== */
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        inbox: resolve(import.meta.dirname, "inbox.html"),
      },
    },
  },
});
