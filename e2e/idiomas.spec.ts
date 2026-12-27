import { expect, test } from "@playwright/test";

test('"/" redirige a /es', async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/es$/);
});

test('"/en" está en inglés', async ({ page }) => {
  await page.goto("/en");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page).toHaveTitle("Gustavo Sandin Carral · Frontend Developer");
});

test("ruta sin idioma conserva la subruta", async ({ page }) => {
  const res = await page.goto("/proyectos");
  await expect(page).toHaveURL(/\/es\/proyectos$/);
  expect(res?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { level: 1, name: "Página no encontrada" }),
  ).toBeVisible();
});

test("idioma no soportado", async ({ page }) => {
  await page.goto("/fr");
  await expect(page).toHaveURL(/\/es\/fr$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Página no encontrada" }),
  ).toBeVisible();
});

test("404 también en inglés", async ({ page }) => {
  const res = await page.goto("/en/no-existe");
  expect(res?.status()).toBe(404);
  await expect(page.getByText("Page not found")).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Back to home" }),
  ).toHaveAttribute("href", "/en");
});

test("los estáticos no se redirigen", async ({ request }) => {
  const res = await request.get("/favicon.ico", { maxRedirects: 0 });
  expect(res.status()).toBe(200);
});

test("alternates hreflang", async ({ page }) => {
  await page.goto("/es");
  await expect(
    page.locator('link[rel="alternate"][hreflang="en"][href$="/en"]'),
  ).toHaveCount(1);
  await expect(
    page.locator('link[rel="alternate"][hreflang="es"][href$="/es"]'),
  ).toHaveCount(1);
});

test("cambiar de idioma", async ({ page }) => {
  await page.goto("/es");
  await page.getByRole("link", { name: "EN", exact: true }).click();
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("cambiar de idioma conserva la sección", async ({ page }) => {
  await page.goto("/es#experiencia");
  await page.getByRole("link", { name: "EN", exact: true }).click();
  await expect(page).toHaveURL(/\/en#experiencia$/);
});

test("sin ancla, el cambio de idioma no añade #", async ({ page }) => {
  await page.goto("/es");
  await expect(
    page.getByRole("link", { name: "EN", exact: true }),
  ).toHaveAttribute("href", "/en");
});

test("Ctrl/Cmd-clic en el otro idioma lo abre en otra pestaña", async ({
  page,
  context,
}) => {
  await page.goto("/es#experiencia");
  const [newPage] = await Promise.all([
    context.waitForEvent("page"),
    page
      .getByRole("link", { name: "EN", exact: true })
      .click({ modifiers: ["ControlOrMeta"] }),
  ]);
  await newPage.waitForLoadState();
  expect(new URL(newPage.url()).pathname).toBe("/en");
  await expect(page).toHaveURL(/\/es#experiencia$/);
});
