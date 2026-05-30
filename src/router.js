// router.js  →  maneja las rutas del SPA

import { renderPersonajes } from "./vistas/vistaPersonajes.js";
import { renderEpisodios } from "./vistas/vistaEpisodios.js";
import { renderUbicaciones } from "./vistas/vistaUbicaciones.js";

const app = document.getElementById("app");

const rutas = {
  "#/characters": renderPersonajes,
  "#/episodes": renderEpisodios,
  "#/locations": renderUbicaciones,
};

export function manejarRuta() {
  const hash = window.location.hash || "#/characters";
  const renderVista = rutas[hash];

  document.querySelectorAll(".nav-link").forEach((link) => {
    if (link.getAttribute("href") === hash) {
      link.classList.add("activo");
    } else {
      link.classList.remove("activo");
    }
  });

  if (renderVista) {
    renderVista(app);
  } else {
    app.innerHTML = `
      <div style="text-align:center; padding:60px;">
        <h2>Página no encontrada</h2>
        <a href="#/characters">Volver al inicio</a>
      </div>
    `;
  }
}