import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/ia-writer-quattro/400.css";
import "@fontsource/ia-writer-quattro/700.css";
import "@fontsource/ia-writer-mono/400.css";
import "./css/themes.css";
import "./css/global.css";
import "./css/shell.css";
import { Shell } from "./shell/Shell.tsx";

// GitHub Pages' 404 page loads this same app, so a deep link still opens the right app.
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Shell />
  </StrictMode>,
);
