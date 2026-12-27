import { expect, test } from "@playwright/test";

test("una ruta con punto que no es un archivo da 404, no 500", async ({
  request,
}) => {
  for (const ruta of [
    "/noexiste.txt",
    "/es/noexiste.xml",
    "/cv/noexiste.pdf",
  ]) {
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
    await expect(
      page.getByRole("heading", { level: 1, name: "Page not found" }),
    ).toBeVisible();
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

test("el 404 de /en solo muestra inglés", async ({ page }) => {
  await page.goto("/en/asdfasfa");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(
    page.getByRole("heading", { level: 1, name: "Page not found" }),
  ).toBeVisible();
  await expect(page.getByText("Página no encontrada")).toBeHidden();
  await expect(
    page.getByRole("link", { name: "Back to home" }),
  ).toHaveAttribute("href", "/en");
});

test("el 404 de /es solo muestra español", async ({ page }) => {
  await page.goto("/es/asdfasfa");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(
    page.getByRole("heading", { level: 1, name: "Página no encontrada" }),
  ).toBeVisible();
  await expect(page.getByText("Page not found")).toBeHidden();
});

test("el idioma en mayúsculas lleva a la versión en minúsculas", async ({
  page,
}) => {
  await page.goto("/EN");
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");

  const res = await page.goto("/Es/x");
  await expect(page).toHaveURL(/\/es\/x$/);
  expect(res?.status()).toBe(404);
});
