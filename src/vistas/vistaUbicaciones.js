import { obtenerUbicaciones } from "../api.js";

export async function renderUbicaciones(contenedor) {
  contenedor.innerHTML = `<p class="cargando">Cargando ubicaciones...</p>`;

  const ubicaciones = await obtenerUbicaciones();

  if (ubicaciones.length === 0) {
    contenedor.innerHTML = `<p class="error-msg">No se pudieron cargar las ubicaciones.</p>`;
    return;
  }

  contenedor.innerHTML = `
    <h1 class="seccion-titulo">Ubicaciones</h1>
    <div class="grid-cards">
      ${ubicaciones.map((u) => tarjetaUbicacion(u)).join("")}
    </div>
  `;
}

function tarjetaUbicacion(ubicacion) {
  return `
    <div class="card-simple">
      <div class="titulo">${ubicacion.name}</div>
      <div class="dato"><span class="material-icons" style="font-size:15px;vertical-align:middle;">label</span> ${ubicacion.type || "Desconocido"}</div>
      <div class="dato"><span class="material-icons" style="font-size:15px;vertical-align:middle;">public</span> ${ubicacion.dimension || "Desconocida"}</div>
      <div class="dato"><span class="material-icons" style="font-size:15px;vertical-align:middle;">people</span> ${ubicacion.residents.length} residentes</div>
    </div>
  `;
}