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
// 02. NAVEGACIÓN DE PUBLICACIONES
// ==================================================

document.addEventListener("DOMContentLoaded", function () {

  const links = Array.from(
    document.querySelectorAll(".pub-sidebar a")
  );

  const sections = links
    .map(link => document.getElementById(
      link.getAttribute("href").substring(1)
    ))
    .filter(Boolean);

  // Ejecutar únicamente si existen las secciones.

  if (!sections.length) return;

  function updateActiveSection() {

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