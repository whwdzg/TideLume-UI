import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@tidelume/web/tidelume.css";
import "./styles/site.css";
import { App } from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
