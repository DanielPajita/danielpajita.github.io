/* ==================================================
   01. MODO CLARO Y OSCURO
   ================================================== */

(function () {

  const clave = "tema-danielpajita";
  let guardado = "light";

  try {
    guardado = localStorage.getItem(clave) || "light";
  } catch (error) {}

  document.documentElement.setAttribute(
    "data-theme",
    guardado === "dark" ? "dark" : "light"
  );

  const boton = document.getElementById("theme-toggle");

  if (!boton) return;


  // Actualizar icono y descripción del botón

  function actualizarBoton() {

    const oscuro =
      document.documentElement.getAttribute("data-theme") === "dark";

    boton.textContent = oscuro ? "☀" : "☾";

    boton.setAttribute(
      "aria-label",
      oscuro ? "Activar modo claro" : "Activar modo oscuro"
    );

    boton.setAttribute(
      "title",
      oscuro ? "Activar modo claro" : "Activar modo oscuro"
    );

  }

  actualizarBoton();


  // Cambiar de tema

  boton.addEventListener("click", function () {

    const actual =
      document.documentElement.getAttribute("data-theme");

    const nuevo = actual === "dark" ? "light" : "dark";

    document.documentElement.setAttribute(
      "data-theme",
      nuevo
    );

    try {
      localStorage.setItem(clave, nuevo);
    } catch (error) {}

    actualizarBoton();

  });

})();


/* ==================================================
   02. NAVEGACIÓN DINÁMICA DE PUBLICACIONES
   ================================================== */

(function () {

  const layout = document.querySelector(".pub-layout");

  if (!layout) return;

  const links = Array.from(
    layout.querySelectorAll('.pub-sidebar a[href^="#"]')
  );

  const sections = links
    .map(function (link) {

      return document.getElementById(
        link.getAttribute("href").substring(1)
      );

    })
    .filter(Boolean);

  if (!sections.length) return;


  // Detectar la sección activa

  function updateActiveSection() {

    if (layout.classList.contains("pub-layout-filtrado")) {
      return;
    }

    const visibles = sections.filter(function (section) {

      return !section.closest("[hidden]");

    });

    if (!visibles.length) return;

    let current = visibles[0].id;


    // Detectar posición de desplazamiento

    visibles.forEach(function (section) {

      if (section.getBoundingClientRect().top <= 120) {

        current = section.id;

      }

    });


    // Detectar el final de la página

    const scrollableHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const reachedBottom =
      scrollableHeight > 0 &&
      window.scrollY >= scrollableHeight - 5;

    if (reachedBottom) {

      current = visibles[visibles.length - 1].id;

    }


    // Actualizar enlace activo

    links.forEach(function (link) {

      const active =
        link.getAttribute("href") === "#" + current;

      link.classList.toggle("active", active);

      if (active) {

        link.setAttribute("aria-current", "location");

      } else {

        link.removeAttribute("aria-current");

      }

    });

  }


  // Eventos de desplazamiento y cambio de tamaño

  window.addEventListener(
    "scroll",
    updateActiveSection,
    { passive: true }
  );

  window.addEventListener(
    "resize",
    updateActiveSection
  );

  window.addEventListener(
    "load",
    updateActiveSection
  );

  layout.addEventListener(
    "publicaciones:filtradas",
    updateActiveSection
  );

  updateActiveSection();

})();


/* ==================================================
   03. FILTRO POR TIPO DE PUBLICACIÓN
   ================================================== */

(function () {

  const layout = document.querySelector(".pub-layout");
  const contenido = document.querySelector(".pub-content");
  const filtro = document.querySelector(".pub-filter");
  const selector = document.getElementById("pub-tipo");


  // Ejecutar únicamente en Publicaciones

  if (!layout || !contenido || !selector || !filtro) {
    return;
  }


  // Identificar categorías de publicaciones

  const categorias = [
    "articulos-cientificos",
    "informes-institucionales",
    "colaboraciones"
  ];


  // Identificar los elementos de cada categoría

  const grupos = {};

  categorias.forEach(function (id) {

    const inicio = document.getElementById(id);

    if (!inicio || !contenido.contains(inicio)) return;

    const elementos = [inicio];


    // Si la categoría es un contenedor completo

    if (
      inicio.tagName === "SECTION" ||
      inicio.tagName === "DIV" ||
      inicio.tagName === "ARTICLE"
    ) {

      grupos[id] = elementos;
      return;

    }


    // Si la categoría comienza con un encabezado

    let siguiente = inicio.nextElementSibling;

    while (siguiente) {

      if (categorias.includes(siguiente.id)) {
        break;
      }

      if (
        siguiente === filtro ||
        siguiente.contains(filtro)
      ) {
        break;
      }

      elementos.push(siguiente);

      siguiente = siguiente.nextElementSibling;

    }

    grupos[id] = elementos;

  });


  // Comprobar que existan categorías

  if (!Object.keys(grupos).length) return;


  // Mostrar el filtro

  filtro.hidden = false;


  // Aplicar filtro por tipo

  function aplicarFiltro() {

    const tipo = selector.value;

    const mostrarTodas =
      tipo === "todas" ||
      tipo === "all" ||
      tipo === "" ||
      !Object.prototype.hasOwnProperty.call(grupos, tipo);


    // Mostrar u ocultar las publicaciones

    Object.keys(grupos).forEach(function (id) {

      const mostrar = mostrarTodas || id === tipo;

      grupos[id].forEach(function (elemento) {

        elemento.hidden = !mostrar;

      });

    });


    // Ajustar distribución de la página

    layout.classList.toggle(
      "pub-layout-filtrado",
      !mostrarTodas
    );


    // Actualizar navegación de publicaciones

    layout.dispatchEvent(
      new Event("publicaciones:filtradas")
    );

  }


  // Detectar cambios en el selector

  selector.addEventListener(
    "change",
    aplicarFiltro
  );


  // Aplicar selección inicial

  aplicarFiltro();

})();


/* ==================================================
   04. ÁREAS DE INTERÉS - PANEL DINÁMICO
   ================================================== */

(function () {

  const contenedor =
    document.getElementById("perfil-intereses");

  const panel =
    document.getElementById("perfil-panel");


  // Ejecutar únicamente en Mi perfil

  if (!contenedor || !panel) return;


  // Identificar tarjetas y paneles

  const tarjetas =
    contenedor.querySelectorAll(".tarjeta-interes");

  const paneles =
    panel.querySelectorAll(".panel-interes");


  // Área de interés seleccionada actualmente

  let interesActivo = null;


  // Función para cerrar el panel

  function cerrarPanel() {

    interesActivo = null;


    // Desactivar todas las tarjetas

    tarjetas.forEach(function (tarjeta) {

      tarjeta.classList.remove("activa");

      tarjeta.setAttribute(
        "aria-pressed",
        "false"
      );

    });


    // Ocultar todos los contenidos

    paneles.forEach(function (elemento) {

      elemento.hidden = true;

    });


    // Ocultar el contenedor completo

    panel.hidden = true;

  }


  // Función para seleccionar un área de interés

  function seleccionarInteres(tarjeta) {

    const interes = tarjeta.dataset.interes;


    // Cerrar si se selecciona nuevamente la misma tarjeta

    if (interesActivo === interes) {

      cerrarPanel();

      return;

    }


    // Registrar el área seleccionada

    interesActivo = interes;


    // Actualizar el estado de las tarjetas

    tarjetas.forEach(function (elemento) {

      const seleccionada = elemento === tarjeta;

      elemento.classList.toggle(
        "activa",
        seleccionada
      );

      elemento.setAttribute(
        "aria-pressed",
        seleccionada ? "true" : "false"
      );

    });


    // Mostrar únicamente el panel correspondiente

    paneles.forEach(function (elemento) {

      elemento.hidden =
        elemento.id !== "panel-" + interes;

    });


    // Mostrar el contenedor del panel

    panel.hidden = false;

  }


  // Detectar clics sobre las tarjetas

  tarjetas.forEach(function (tarjeta) {

    tarjeta.addEventListener("click", function () {

      seleccionarInteres(tarjeta);

    });

  });


  // Estado inicial: todas las tarjetas desactivadas

  cerrarPanel();

})();