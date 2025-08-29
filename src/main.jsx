import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./styles.css";

function showErrorOverlay(message) {
  try {
    let el = document.getElementById("error-overlay");
    if (!el) {
      el = document.createElement("div");
      el.id = "error-overlay";
      document.body.appendChild(el);
    }
    el.style.position = "fixed";
    el.style.left = 0;
    el.style.top = 0;
    el.style.right = 0;
    el.style.bottom = 0;
    el.style.background = "white";
    el.style.color = "red";
    el.style.padding = "20px";
    el.style.zIndex = 999999;
    el.innerText = message;
  } catch (e) {
    console.error("showErrorOverlay failed", e);
  }
}

window.addEventListener("error", (e) => {
  console.error("Window error", e.error || e.message);
  showErrorOverlay("Renderer error: " + (e.error?.message || e.message));
});
window.addEventListener("unhandledrejection", (e) => {
  console.error("Unhandled rejection", e.reason);
  showErrorOverlay(
    "Unhandled rejection: " + (e.reason?.message || JSON.stringify(e.reason))
  );
});

try {
  const isDevelopment = import.meta.env.DEV;

  createRoot(document.getElementById("root")).render(
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      {isDevelopment ? (
        <App />
      ) : (
        <React.StrictMode>
          <App />
        </React.StrictMode>
      )}
    </BrowserRouter>
  );
} catch (err) {
  console.error("Render failed", err);
  if (typeof window !== "undefined" && document?.body)
    showErrorOverlay("Render failed: " + err.message);
}
