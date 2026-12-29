// ---------- Menú ----------

const botonMenu = document.querySelector(".abrir-menu");
const menu = document.querySelector(".menu");
const botonSituaciones = document.querySelector(".menu-situaciones > button");

function mostrarMenu(abierto) {
  menu.classList.toggle("abierto", abierto);
  botonMenu.setAttribute("aria-expanded", abierto);
  botonMenu.textContent = abierto ? "Cerrar" : "Menú";
}

function mostrarSituaciones(abierto) {
  botonSituaciones.setAttribute("aria-expanded", abierto);
}

botonMenu.addEventListener("click", () => {
  mostrarMenu(!menu.classList.contains("abierto"));
});

botonSituaciones.addEventListener("click", () => {
  mostrarSituaciones(botonSituaciones.getAttribute("aria-expanded") !== "true");
});

// Se cierra al tocar afuera, al elegir una opción o con Escape.
document.addEventListener("click", (evento) => {
  if (!evento.target.closest(".menu-situaciones")) mostrarSituaciones(false);
  if (!evento.target.closest(".encabezado") || evento.target.closest(".menu a")) {
    mostrarMenu(false);
  }
});

document.addEventListener("keydown", (evento) => {
  if (evento.key !== "Escape") return;
  if (botonSituaciones.getAttribute("aria-expanded") === "true") {
    mostrarSituaciones(false);
    botonSituaciones.focus();
  } else if (menu.classList.contains("abierto")) {
    mostrarMenu(false);
    botonMenu.focus();
  }
});

// ---------- Inicio: la foto acompaña a la situación ----------

const fotos = document.querySelectorAll(".situaciones-fotos img");

document.querySelectorAll(".situaciones-lista a").forEach((enlace, posicion) => {
  const mostrarFoto = () => {
    fotos.forEach((foto, i) => foto.classList.toggle("visible", i === posicion));
  };
  enlace.addEventListener("mouseenter", mostrarFoto);
  enlace.addEventListener("focus", mostrarFoto);
});

// ---------- WhatsApp ----------

function enlaceWhatsapp(texto) {
  return `https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent(texto)}`;
}

// Los elementos con data-whatsapp solo aparecen cuando hay un número cargado.
if (CONTACTO.whatsapp) {
  document.querySelectorAll("[data-whatsapp]").forEach((elemento) => {
    elemento.hidden = false;
    const enlace = elemento.querySelector("a");
    if (enlace) enlace.href = enlaceWhatsapp("Hola, quiero hacer una consulta.");
  });
}

// ---------- Formulario ----------

const formulario = document.querySelector(".formulario");

if (formulario) {
  const estado = formulario.querySelector(".estado");

  // contacto.html?tema=herencia deja el tema elegido.
  const tema = new URLSearchParams(location.search).get("tema");
  if (tema) {
    const opcion = formulario.querySelector(`option[data-tema="${CSS.escape(tema)}"]`);
    if (opcion) opcion.selected = true;
  }

  const marcarError = (campo, mensaje) => {
    const error = document.getElementById(`${campo.id}-error`);
    campo.setAttribute("aria-invalid", Boolean(mensaje));
    error.textContent = mensaje;
    error.hidden = !mensaje;
  };

  const obligatorios = [...formulario.querySelectorAll("[data-falta]")];

  obligatorios.forEach((campo) => {
    campo.addEventListener("input", () => {
      if (campo.value.trim()) marcarError(campo, "");
    });
  });

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    estado.hidden = true;

    const vacios = obligatorios.filter((campo) => !campo.value.trim());
    obligatorios.forEach((campo) => {
      marcarError(campo, vacios.includes(campo) ? campo.dataset.falta : "");
    });
    if (vacios.length) {
      vacios[0].focus();
      return;
    }

    if (!CONTACTO.whatsapp) {
      estado.textContent =
        "Tu consulta no se envió: el formulario todavía no está activado.";
      estado.hidden = false;
      return;
    }

    const datos = new FormData(formulario);
    const lugar = datos.get("lugar").trim();
    const lineas = [
      `Hola, soy ${datos.get("nombre").trim()}.`,
      `Tema: ${datos.get("tema")}`,
      ...(lugar ? [`Escribo desde: ${lugar}`] : []),
      "",
      datos.get("mensaje").trim(),
    ];

    const direccion = enlaceWhatsapp(lineas.join("\n"));
    window.open(direccion, "_blank", "noopener");

    estado.innerHTML =
      'Abrimos WhatsApp con tu consulta escrita. Falta que toques "Enviar" ahí. ' +
      '¿No se abrió? <a target="_blank" rel="noopener">Abrir WhatsApp</a>';
    estado.querySelector("a").href = direccion;
    estado.hidden = false;
  });
}
