/* Starting point for the owner inbox page (inbox.html). */
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../index.css";
import Inbox from "./Inbox.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Inbox />
  </StrictMode>
);
