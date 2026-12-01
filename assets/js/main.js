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

    document.documentElement.setAttribute("data-theme", nuevo);

    try {
      localStorage.setItem(clave, nuevo);
    } catch (error) {}

    actualizarBoton();
  });
})();
