// Se ejecuta en <head> antes de pintar: aplica el tema guardado (oscuro por
// defecto) para que la página no parpadee al cargar.
export const themeScript = `(function () {
  var theme = "dark";
  try {
    if (localStorage.getItem("theme") === "light") theme = "light";
  } catch (e) {}
  document.documentElement.dataset.theme = theme;
})();`;
