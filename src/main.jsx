import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { THEME } from "./data/wedding";
import "./styles.css";
import "./krishna.css";
import "./cover.css";

// Apply the colour theme before first paint (see THEME in data/wedding.js).
document.documentElement.dataset.theme = THEME;
document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME === "red" ? "#4e0a16" : "#0a2440");

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
