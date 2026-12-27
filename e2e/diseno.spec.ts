import { expect, test } from "@playwright/test";

for (const locale of ["es", "en"]) {
  test.describe(`móvil en /${locale}`, () => {
    test.use({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
    });

    test("no hay scroll horizontal", async ({ page }) => {
      await page.goto(`/${locale}`);
      const fits = await page.evaluate(
        () =>
          document.documentElement.scrollWidth <=
          document.documentElement.clientWidth,
      );
      expect(fits).toBe(true);
    });
  });
}

test("la cabecera muestra secciones, idioma y tema en escritorio", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/es");
  const header = page.getByRole("banner");
  await expect(
    header.getByRole("navigation", { name: "Secciones" }),
  ).toBeVisible();
  await expect(
    header.getByRole("navigation", { name: "Idioma" }),
  ).toBeVisible();
  await expect(
    header.getByRole("button", { name: "Modo claro" }),
  ).toBeVisible();
  const box = await header.boundingBox();
  expect(box!.height).toBeLessThan(120);
});

test("la foto y la captura caben en su contenedor", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/es");
  for (const name of ["Gustavo Sandin Carral", /Pantalla de inicio de Koban/]) {
    const img = page.getByRole("img", { name });
    const fits = await img.evaluate((el) => {
      const parent = el.parentElement!.getBoundingClientRect();
      return el.getBoundingClientRect().width <= parent.width + 1;
    });
    expect(fits).toBe(true);
    const height = (await img.boundingBox())!.height;
    expect(height).toBeLessThan(700);
  }
});

test("el foco de teclado es visible", async ({ page }) => {
  await page.goto("/es");
  await page.keyboard.press("Tab");
  const outline = await page.evaluate(() => {
    const el = document.activeElement as HTMLElement;
    return getComputedStyle(el).outlineStyle;
  });
  expect(outline).not.toBe("none");
});
