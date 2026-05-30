export function mostrarToast(mensaje, tipo = "exito") {
  const toast = document.getElementById("toast");
  toast.textContent = mensaje;
  toast.className = tipo;
  toast.style.display = "block";

  setTimeout(() => {
    toast.style.display = "none";
  }, 3000);
}


export function pedirConfirmacion(mensaje) {
  return new Promise((resolve) => {
    const overlay = document.createElement("div");
    overlay.className = "overlay";

    overlay.innerHTML = `
      <div class="modal">
        <p>${mensaje}</p>
        <div class="botones">
          <button class="btn-eliminar" id="btn-confirmar">Sí, eliminar</button>
          <button class="btn-cancelar" id="btn-cancelar">Cancelar</button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);

    overlay.querySelector("#btn-confirmar").addEventListener("click", () => {
      overlay.remove();
      resolve(true);
    });

    overlay.querySelector("#btn-cancelar").addEventListener("click", () => {
      overlay.remove();
      resolve(false);
    });
  });
}