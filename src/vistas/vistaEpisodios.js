import { obtenerEpisodios } from "../api.js";

export async function renderEpisodios(contenedor) {
  contenedor.innerHTML = `<p class="cargando">Cargando episodios...</p>`;

  const episodios = await obtenerEpisodios();

  if (episodios.length === 0) {
    contenedor.innerHTML = `<p class="error-msg">No se pudieron cargar los episodios.</p>`;
    return;
  }

  contenedor.innerHTML = `
    <h1 class="seccion-titulo">Episodios</h1>
    <div class="grid-cards">
      ${episodios.map((ep) => tarjetaEpisodio(ep)).join("")}
    </div>
  `;
}

function tarjetaEpisodio(episodio) {
  return `
    <div class="card-simple">
      <div class="titulo">${episodio.name}</div>
      <div class="dato"><span class="material-icons" style="font-size:15px;vertical-align:middle;">calendar_today</span> ${episodio.air_date}</div>
      <div class="dato"><span class="material-icons" style="font-size:15px;vertical-align:middle;">movie</span> ${episodio.episode}</div>
      <div class="dato"><span class="material-icons" style="font-size:15px;vertical-align:middle;">group</span> ${episodio.characters.length} personajes</div>
    </div>
  `;
}