/* =====================================================================
   vite.config.js  —  BUILD SETTINGS
   =====================================================================
   - react()        lets Vite understand JSX (the HTML-like code in .jsx files)
   - tailwindcss()  turns the Tailwind class names you use into real CSS
   - base: "./"     makes the built site work from any folder or sub-path,
                    for example https://<you>.github.io/portfolio/
   ===================================================================== */
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
});
