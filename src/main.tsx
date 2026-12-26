import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

const rootEl = document.getElementById("root");
if (!rootEl) {
  throw new Error("No se encontró el elemento #root en index.html");
}

createRoot(rootEl).render(
  <StrictMode>
    <App />
  </StrictMode>
);

if (import.meta.env.PROD && "serviceWorker" in navigator) {
  window.addEventListener("load", () => {
<<<<<<< HEAD
    navigator.serviceWorker
      .register(`${import.meta.env.BASE_URL}sw.js`, {
        scope: import.meta.env.BASE_URL,
      })
      .catch((err) => {
        console.error("Error registrando Service Worker:", err);
      });
=======
    navigator.serviceWorker.register("/sw.js").catch((err) => {
      console.error("Error registrando Service Worker:", err);
    });
>>>>>>> 8c39d31 (feat: prompts mas cortos, perfiles diseño/dev e imagenes, preguntar datos y librerias)
  });
}
