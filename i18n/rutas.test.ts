import { rutaEnIdioma } from "./rutas";

test("cambia el idioma de la portada", () => {
  expect(rutaEnIdioma("/es", "en")).toBe("/en");
});

test("conserva la subruta", () => {
  expect(rutaEnIdioma("/es/proyectos", "en")).toBe("/en/proyectos");
  expect(rutaEnIdioma("/en/a/b", "es")).toBe("/es/a/b");
});

test("antepone el idioma si la ruta no tiene", () => {
  expect(rutaEnIdioma("/", "en")).toBe("/en");
  expect(rutaEnIdioma("/fr/x", "en")).toBe("/en/fr/x");
});
