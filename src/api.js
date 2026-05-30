

const BASE = "https://rickandmortyapi.com/api";

export async function obtenerPersonajes() {
  try {
    const [pag1, pag2] = await Promise.all([
      fetch(`${BASE}/character?page=1`).then(r => r.json()),
      fetch(`${BASE}/character?page=2`).then(r => r.json()),
    ]);
    return [...pag1.results, ...pag2.results];
  } catch (error) {
    console.error("Error al obtener personajes:", error);
    return [];
  }
}

export async function obtenerEpisodios() {
  try {
    const respuesta = await fetch(`${BASE}/episode?page=1`);
    const datos = await respuesta.json();
    return datos.results;
  } catch (error) {
    console.error("Error al obtener episodios:", error);
    return [];
  }
}

export async function obtenerUbicaciones() {
  try {
    const respuesta = await fetch(`${BASE}/location?page=1`);
    const datos = await respuesta.json();
    return datos.results;
  } catch (error) {
    console.error("Error al obtener ubicaciones:", error);
    return [];
  }
}