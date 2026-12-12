/* =====================================================================
   main.jsx  —  THE STARTING POINT
   Loads the styles and draws <App /> into <div id="root"> in index.html.
   You normally never need to edit this file.
   ===================================================================== */
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
