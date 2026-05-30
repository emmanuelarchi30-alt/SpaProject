

export function obtenerPersonajesLocales() {
  const guardados = localStorage.getItem("personajes_locales");
  return guardados ? JSON.parse(guardados) : [];
}

export function guardarPersonajesLocales(lista) {
  localStorage.setItem("personajes_locales", JSON.stringify(lista));
}


export function obtenerEdiciones() {
  const guardadas = localStorage.getItem("ediciones");
  return guardadas ? JSON.parse(guardadas) : {};
}

export function guardarEdicion(id, datos) {
  const ediciones = obtenerEdiciones();
  ediciones[id] = datos;
  localStorage.setItem("ediciones", JSON.stringify(ediciones));
}


export function obtenerEliminados() {
  const guardados = localStorage.getItem("eliminados");
  return guardados ? JSON.parse(guardados) : [];
}

export function agregarEliminado(id) {
  const eliminados = obtenerEliminados();
  if (!eliminados.includes(id)) {
    eliminados.push(id);
    localStorage.setItem("eliminados", JSON.stringify(eliminados));
  }
}