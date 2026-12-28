import { expect, test } from "@playwright/test";

test("la portada carga con título y nombre", async ({ page }) => {
  await page.goto("/es");
  await expect(page).toHaveTitle(
    "Gustavo Sandín Carral · Desarrollador Frontend",
  );
  await expect(
    page.getByRole("heading", { level: 1, name: /Gustavo Sandín Carral/ }),
  ).toBeVisible();
});

test("el documento está en español", async ({ page }) => {
  await page.goto("/es");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
});

test.describe("en móvil", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });

  test("no hay scroll horizontal", async ({ page }) => {
    await page.goto("/es");
    const sinScroll = await page.evaluate(
      () =>
        document.documentElement.scrollWidth <=
        document.documentElement.clientWidth,
    );
    expect(sinScroll).toBe(true);
  });
});

test("una ruta inexistente muestra la página 404", async ({ page }) => {
  const res = await page.goto("/es/no-existe");
  expect(res?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { level: 1, name: "Página no encontrada" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Volver al inicio" }),
  ).toHaveAttribute("href", "/es");
});

test("en /en se ve el contenido en inglés y su captura", async ({ page }) => {
  await page.goto("/en");
  await expect(
    page.getByRole("heading", { level: 2, name: "Featured project" }),
  ).toBeVisible();
  await expect(
    page.getByRole("img", { name: /Koban home screen/ }),
  ).toHaveAttribute("src", /koban-home-en\.png/);
});

test("en /es la captura es la española", async ({ page }) => {
  await page.goto("/es");
  await expect(
    page.getByRole("img", { name: /Pantalla de inicio de Koban/ }),
  ).toHaveAttribute("src", /koban-inicio-es\.png/);
});
