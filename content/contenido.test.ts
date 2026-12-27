import { getContenido } from "./index";

type Forma = string | Forma[] | { [clave: string]: Forma };

// Sustituye cada texto por "s" y conserva claves, longitudes y estados,
// para comparar la estructura de los dos idiomas.
function forma(valor: unknown, clave = ""): Forma {
  if (typeof valor === "string") return clave === "estado" ? valor : "s";
  if (Array.isArray(valor)) return valor.map((v) => forma(v));
  if (valor && typeof valor === "object") {
    return Object.fromEntries(
      Object.entries(valor).map(([k, v]) => [k, forma(v, k)]),
    );
  }
  return String(valor);
}

function textos(valor: unknown): string[] {
  if (typeof valor === "string") return [valor];
  if (Array.isArray(valor)) return valor.flatMap(textos);
  if (valor && typeof valor === "object")
    return Object.values(valor).flatMap(textos);
  return [];
}

test("es y en tienen la misma estructura", () => {
  expect(forma(getContenido("en"))).toEqual(forma(getContenido("es")));
});

test("ningún texto está vacío", () => {
  for (const lang of ["es", "en"] as const) {
    for (const texto of textos(getContenido(lang))) {
      expect(texto.trim()).not.toBe("");
    }
  }
});

test("datos clave", () => {
  const es = getContenido("es");
  expect(es.experiencia.puestos).toHaveLength(3);
  expect(es.experiencia.puestos[0].empresa).toBe("Michael Page");
  expect(es.contacto.email).toBe("gustavo@sandincarral.es");
  expect(getContenido("en").hero.rol).toBe(
    "Frontend Developer · React / Next.js",
  );
});
