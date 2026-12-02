// ==================================================
// 01. MODO CLARO Y OSCURO
// ==================================================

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


// ==================================================
// 02. NAVEGACIÓN Y FILTRO DE PUBLICACIONES
// ==================================================

document.addEventListener("DOMContentLoaded", function () {

  // Ejecutar únicamente en la página de Publicaciones.

  const layout = document.querySelector(".pub-layout");

  if (!layout) return;

  const content = layout.querySelector(".pub-content");
  const sidebar = layout.querySelector(".pub-sidebar");

  if (!content || !sidebar) return;


  // --------------------------------------------------
  // IDENTIFICAR LAS CATEGORÍAS DE PUBLICACIONES
  // --------------------------------------------------

  const links = Array.from(
    sidebar.querySelectorAll('a[href^="#"]')
  );

  const sections = links
    .map(link => document.getElementById(
      link.getAttribute("href").substring(1)
    ))
    .filter(Boolean);

  if (!sections.length) return;

  const filtro = content.querySelector("#pub-tipo");

  const contenedorFiltro =
    content.querySelector(".pub-filter");

  const grupos = new Map();


  // Agrupar el contenido de cada categoría.

  if (sections.every(section => section.parentElement === content)) {

    sections.forEach(section => {

      const elementos = [];

      let elemento = section;

      while (elemento) {

        elementos.push(elemento);

        elemento = elemento.nextElementSibling;

        if (sections.includes(elemento)) break;

      }

      grupos.set(section.id, elementos);

    });

  }


  // --------------------------------------------------
  // DETECCIÓN AUTOMÁTICA DE LA SECCIÓN ACTIVA
  // --------------------------------------------------

  function updateActiveSection() {

    if (sidebar.hidden) return;

    let current = sections[0].id;

    sections.forEach(section => {

      if (section.getBoundingClientRect().top <= 120) {
        current = section.id;
      }

    });


    // Detectar la última sección al llegar al final.

    const scrollableHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const reachedBottom =
      scrollableHeight > 0 &&
      window.scrollY >= scrollableHeight - 5;

    if (reachedBottom) {
      current = sections[sections.length - 1].id;
    }


    // Actualizar el enlace activo.

    links.forEach(link => {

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


  // --------------------------------------------------
  // FILTRO POR TIPO DE PUBLICACIÓN
  // --------------------------------------------------

  function aplicarFiltro() {

    const tipo = filtro.value;

    const mostrarTodas =
      tipo === "todas" || !grupos.has(tipo);


    // Mostrar u ocultar las categorías.

    grupos.forEach((elementos, id) => {

      elementos.forEach(elemento => {

        elemento.hidden =
          !mostrarTodas && id !== tipo;

      });

    });


    // Mostrar el menú lateral únicamente cuando
    // estén visibles todas las publicaciones.

    sidebar.hidden = !mostrarTodas;


    // Aprovechar el ancho disponible.

    layout.classList.toggle(
      "pub-layout-filtrado",
      !mostrarTodas
    );


    // Actualizar la navegación lateral.

    updateActiveSection();

  }


  // --------------------------------------------------
  // ACTIVAR EL FILTRO
  // --------------------------------------------------

  if (
    filtro &&
    contenedorFiltro &&
    grupos.size === sections.length
  ) {

    contenedorFiltro.hidden = false;

    filtro.addEventListener(
      "change",
      aplicarFiltro
    );

    aplicarFiltro();

  }


  // --------------------------------------------------
  // EVENTOS DE NAVEGACIÓN
  // --------------------------------------------------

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

  updateActiveSection();

});