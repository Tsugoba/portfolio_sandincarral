import { pathInLocale } from "./routes";

test("cambia el idioma de la portada", () => {
  expect(pathInLocale("/es", "en")).toBe("/en");
});

test("conserva la subruta", () => {
  expect(pathInLocale("/es/proyectos", "en")).toBe("/en/proyectos");
  expect(pathInLocale("/en/a/b", "es")).toBe("/es/a/b");
});

test("antepone el idioma si la ruta no tiene", () => {
  expect(pathInLocale("/", "en")).toBe("/en");
  expect(pathInLocale("/fr/x", "en")).toBe("/en/fr/x");
});

test("la política de privacidad de Koban tiene una URL por idioma", () => {
  expect(pathInLocale("/koban/privacidad", "en")).toBe("/koban/privacy");
  expect(pathInLocale("/koban/privacy", "es")).toBe("/koban/privacidad");
  expect(pathInLocale("/koban/privacy", "en")).toBe("/koban/privacy");
});
