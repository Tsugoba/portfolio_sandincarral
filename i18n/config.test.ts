import { isLocale } from "./config";

test("reconoce los idiomas soportados", () => {
  expect(isLocale("es")).toBe(true);
  expect(isLocale("en")).toBe(true);
});

test("rechaza idiomas no soportados", () => {
  expect(isLocale("fr")).toBe(false);
  expect(isLocale("ES")).toBe(false);
  expect(isLocale("")).toBe(false);
});
