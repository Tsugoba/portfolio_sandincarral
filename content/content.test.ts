import { getContent } from "./index";

type Shape = string | Shape[] | { [key: string]: Shape };

// Sustituye cada texto por "s" y conserva claves, longitudes y estados,
// para comparar la estructura de los dos idiomas.
function shape(value: unknown, key = ""): Shape {
  if (typeof value === "string") return key === "status" ? value : "s";
  if (Array.isArray(value)) return value.map((v) => shape(v));
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, shape(v, k)]),
    );
  }
  return String(value);
}

function texts(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(texts);
  if (value && typeof value === "object")
    return Object.values(value).flatMap(texts);
  return [];
}

test("es y en tienen la misma estructura", () => {
  expect(shape(getContent("en"))).toEqual(shape(getContent("es")));
});

test("ningún texto está vacío", () => {
  for (const locale of ["es", "en"] as const) {
    for (const text of texts(getContent(locale))) {
      expect(text.trim()).not.toBe("");
    }
  }
});

test("datos clave", () => {
  const es = getContent("es");
  expect(es.experience.jobs).toHaveLength(3);
  expect(es.experience.jobs[0].company).toBe("Michael Page");
  expect(es.contact.email).toBe("gustavo@sandincarral.es");
  expect(getContent("en").hero.role).toBe(
    "Frontend Developer · React / Next.js",
  );
  expect(getContent("en").notFound.title).toBe("Page not found");
});
