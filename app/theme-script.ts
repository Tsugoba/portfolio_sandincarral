// Se ejecuta en <head> antes de pintar:
// - aplica el tema guardado (oscuro por defecto) para que la página no parpadee;
// - marca con la clase "motion" si se van a animar los textos, para ocultarlos
//   hasta que empiecen a escribirse (sin JavaScript se ven completos).
export const themeScript = `(function () {
  var html = document.documentElement;
  var theme = "dark";
  try {
    if (localStorage.getItem("theme") === "light") theme = "light";
  } catch (e) {}
  html.dataset.theme = theme;
  if (
    window.matchMedia &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    "IntersectionObserver" in window
  ) {
    html.classList.add("motion");
  }
})();`;
