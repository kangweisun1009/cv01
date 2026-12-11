import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import AurevonIntro from "./AurevonIntro";
import "./styles.css";

const introRoot = document.getElementById("intro-root");

if (!introRoot) {
  throw new Error("Missing #intro-root mount element.");
}

createRoot(introRoot).render(
  <StrictMode>
    <AurevonIntro
      onEnterPortfolio={() => {
        window.dispatchEvent(new Event("aurevon:enter-portfolio"));
      }}
    />
  </StrictMode>,
);
