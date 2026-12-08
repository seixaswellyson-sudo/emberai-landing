import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./styles/sections.css";
import App from "./App";

import { initSmoothScroll } from "./lib/smooth";
requestAnimationFrame(() => initSmoothScroll());
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
