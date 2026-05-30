// vistaPersonajes.js  →  vista con CRUD

import { obtenerPersonajes } from "../api.js";
import {
  obtenerPersonajesLocales,
  guardarPersonajesLocales,
  obtenerEdiciones,
  guardarEdicion,
  obtenerEliminados,
  agregarEliminado,
} from "../estado.js";
import { mostrarToast, pedirConfirmacion } from "../utils.js";

let modoEdicion = null;

export async function renderPersonajes(contenedor) {
  contenedor.innerHTML = `<p class="cargando">Cargando personajes...</p>`;

  const personajesAPI = await obtenerPersonajes();

  if (personajesAPI.length === 0) {
    contenedor.innerHTML = `<p class="error-msg">No se pudo conectar con la API.</p>`;
    return;
  }

  contenedor.innerHTML = `
    <h1 class="seccion-titulo">Personajes</h1>
    <button class="btn-crear" id="btn-mostrar-form">+ Crear personaje</button>
    <div id="contenedor-form" style="display:none;">
      ${formularioHTML()}
    </div>
    <div class="grid-cards" id="grid-personajes"></div>
  `;

  renderizarTarjetas(personajesAPI);

  document.getElementById("btn-mostrar-form").addEventListener("click", () => {
    const form = document.getElementById("contenedor-form");
    const visible = form.style.display !== "none";
    form.style.display = visible ? "none" : "block";
    modoEdicion = null;
    limpiarFormulario();
    document.querySelector(".formulario h2").textContent = "Crear personaje";
  });

  document.getElementById("form-personaje").addEventListener("submit", (e) => {
    e.preventDefault();
    modoEdicion ? editarPersonaje(modoEdicion) : crearPersonaje();
    renderizarTarjetas(personajesAPI);
  });

  document.getElementById("btn-cancelar-form").addEventListener("click", () => {
    document.getElementById("contenedor-form").style.display = "none";
    modoEdicion = null;
    limpiarFormulario();
  });
}

function renderizarTarjetas(personajesAPI) {
  const grid = document.getElementById("grid-personajes");
  if (!grid) return;

  const eliminados = obtenerEliminados();
  const ediciones = obtenerEdiciones();
  const locales = obtenerPersonajesLocales();

  const apiFiltrada = personajesAPI
    .filter((p) => !eliminados.includes(p.id))
    .map((p) => {
      if (ediciones[p.id]) {
        return { ...p, ...ediciones[p.id], esLocal: false, editado: true };
      }
      return { ...p, esLocal: false };
    });

  const todos = [...apiFiltrada, ...locales];

  if (todos.length === 0) {
    grid.innerHTML = `<p style="color:#888;">No hay personajes para mostrar.</p>`;
    return;
  }

  grid.innerHTML = todos.map((p) => tarjetaHTML(p)).join("");

  grid.querySelectorAll(".btn-eliminar").forEach((btn) => {
    btn.addEventListener("click", () =>
      eliminarPersonaje(btn.dataset.id, btn.dataset.tipo, personajesAPI)
    );
  });

  grid.querySelectorAll(".btn-editar").forEach((btn) => {
    btn.addEventListener("click", () =>
      abrirEdicion(btn.dataset.id, btn.dataset.tipo, personajesAPI)
    );
  });
}

function tarjetaHTML(personaje) {
  const imagen = personaje.image || "https://via.placeholder.com/200x180?text=Sin+imagen";
  return `
    <div class="card-personaje">
      <img src="${imagen}" alt="${personaje.name}" onerror="this.src='https://via.placeholder.com/200x180?text=Sin+imagen'" />
      <div class="info">
        ${personaje.esLocal ? '<span class="badge-local">Creado por ti</span>' : ""}
        ${personaje.editado ? '<span class="badge-local" style="background:#00b4d8;">Editado</span>' : ""}
        <div class="nombre">${personaje.name}</div>
        <div class="detalle">Especie: ${personaje.species}</div>
        <div class="detalle">Estado: ${personaje.status}</div>
        <div class="detalle">Género: ${personaje.gender}</div>
      </div>
      <div class="acciones">
        <button class="btn-editar" data-id="${personaje.id}" data-tipo="${personaje.esLocal ? "local" : "api"}">Editar</button>
        <button class="btn-eliminar" data-id="${personaje.id}" data-tipo="${personaje.esLocal ? "local" : "api"}">Eliminar</button>
      </div>
    </div>
  `;
}

function formularioHTML() {
  return `
    <div class="formulario">
      <h2>Crear personaje</h2>
      <form id="form-personaje">
        <label>Nombre</label>
        <input type="text" id="input-nombre" placeholder="Ej: Rick Sanchez" />
        <label>Especie</label>
        <input type="text" id="input-especie" placeholder="Ej: Human" />
        <label>Género</label>
        <select id="input-genero">
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Genderless">Genderless</option>
          <option value="unknown">unknown</option>
        </select>
        <label>Estado</label>
        <select id="input-estado">
          <option value="Alive">Alive</option>
          <option value="Dead">Dead</option>
          <option value="unknown">unknown</option>
        </select>
        <label>URL de imagen</label>
        <input type="text" id="input-imagen" placeholder="https://..." />
        <div class="botones">
          <button type="submit" class="btn-guardar">Guardar</button>
          <button type="button" class="btn-cancelar" id="btn-cancelar-form">Cancelar</button>
        </div>
      </form>
    </div>
  `;
}

function crearPersonaje() {
  const nombre = document.getElementById("input-nombre").value.trim();
  const especie = document.getElementById("input-especie").value.trim();
  const genero = document.getElementById("input-genero").value;
  const estado = document.getElementById("input-estado").value;
  const imagen = document.getElementById("input-imagen").value.trim();

  if (!nombre || !especie) {
    mostrarToast("El nombre y la especie son obligatorios.", "error");
    return;
  }

  const nuevo = {
    id: "local_" + Date.now(),
    name: nombre,
    species: especie,
    gender: genero,
    status: estado,
    image: imagen || "",
    esLocal: true,
  };

  const locales = obtenerPersonajesLocales();
  locales.push(nuevo);
  guardarPersonajesLocales(locales);

  document.getElementById("contenedor-form").style.display = "none";
  limpiarFormulario();
  mostrarToast("Personaje creado con éxito.");
}

async function eliminarPersonaje(id, tipo, personajesAPI) {
  const confirmo = await pedirConfirmacion("¿Seguro que quieres eliminar este personaje?");
  if (!confirmo) return;

  if (tipo === "local") {
    let locales = obtenerPersonajesLocales();
    locales = locales.filter((p) => p.id !== id);
    guardarPersonajesLocales(locales);
  } else {
    agregarEliminado(Number(id));
  }

  mostrarToast("Personaje eliminado.");
  renderizarTarjetas(personajesAPI);
}

function abrirEdicion(id, tipo, personajesAPI) {
  modoEdicion = { id, tipo };

  let personaje;
  if (tipo === "local") {
    personaje = obtenerPersonajesLocales().find((p) => p.id === id);
  } else {
    const ediciones = obtenerEdiciones();
    const base = personajesAPI.find((p) => p.id === Number(id));
    personaje = { ...base, ...(ediciones[id] || {}) };
  }

  if (!personaje) return;

  document.getElementById("contenedor-form").style.display = "block";
  document.querySelector(".formulario h2").textContent = "Editar personaje";
  document.getElementById("input-nombre").value = personaje.name;
  document.getElementById("input-especie").value = personaje.species;
  document.getElementById("input-estado").value = personaje.status;
  document.getElementById("input-genero").value = personaje.gender || "Male";
  document.getElementById("input-imagen").value = personaje.image || "";

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function editarPersonaje({ id, tipo }) {
  const nombre = document.getElementById("input-nombre").value.trim();
  const especie = document.getElementById("input-especie").value.trim();
  const estado = document.getElementById("input-estado").value;
  const genero = document.getElementById("input-genero").value;
  const imagen = document.getElementById("input-imagen").value.trim();

  if (!nombre || !especie) {
    mostrarToast("El nombre y la especie son obligatorios.", "error");
    return;
  }

  if (tipo === "local") {
    let locales = obtenerPersonajesLocales();
    locales = locales.map((p) => {
      if (p.id === id) return { ...p, name: nombre, species: especie, status: estado, gender: genero, image: imagen };
      return p;
    });
    guardarPersonajesLocales(locales);
  } else {
    guardarEdicion(Number(id), { name: nombre, species: especie, status: estado });
  }

  document.getElementById("contenedor-form").style.display = "none";
  modoEdicion = null;
  limpiarFormulario();
  mostrarToast("Personaje editado con éxito.");
}

function limpiarFormulario() {
  const campos = ["input-nombre", "input-especie", "input-imagen"];
  campos.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });
}