import { expect, test } from "@playwright/test";

test("una ruta con punto que no es un archivo da 404, no 500", async ({
  request,
}) => {
  for (const ruta of ["/robots.txt", "/noexiste.txt", "/sitemap.xml"]) {
    const res = await request.get(ruta, { maxRedirects: 0 });
    expect(res.status(), ruta).toBe(404);
  }
});

test("el 404 llega renderizado en el HTML, sin depender de JavaScript", async ({
  request,
}) => {
  const res = await request.get("/es/proyectos");
  expect(res.status()).toBe(404);
  const html = await res.text();
  expect(html).toContain('<html lang="es"');
  expect(html).toMatch(/<h1[^>]*>Página no encontrada<\/h1>/);
});

test.describe("sin JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("el 404 es legible", async ({ page }) => {
    await page.goto("/en/no-existe");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });
});

test("las anclas de la cabecera apuntan a la portada del idioma", async ({
  page,
}) => {
  await page.goto("/en");
  const nav = page.getByRole("navigation", { name: "Sections" });
  await expect(nav.getByRole("link", { name: "Experience" })).toHaveAttribute(
    "href",
    "/en#experiencia",
  );
});
