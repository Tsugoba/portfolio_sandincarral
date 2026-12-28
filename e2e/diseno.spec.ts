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

test("la foto de la cabecera se carga con prioridad", async ({ page }) => {
  await page.goto("/es");
  const photo = page.getByRole("img", { name: "Gustavo Sandin Carral" });
  expect(await photo.getAttribute("loading")).not.toBe("lazy");
  await expect(photo).toHaveAttribute("fetchpriority", "high");
});

test.describe("foto en móvil", () => {
  test.use({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3 });

  test("en móvil la foto se descarga al tamaño del avatar", async ({
    page,
  }) => {
    await page.goto("/es");
    const photo = page.getByRole("img", { name: "Gustavo Sandin Carral" });
    await expect(photo).toBeVisible();
    const src = await photo.evaluate((img: HTMLImageElement) => img.currentSrc);
    const width = Number(new URL(src).searchParams.get("w"));
    // Avatar de 112 px a 3x: basta con 384 px, no con la foto a 1080+.
    expect(width).toBeLessThanOrEqual(384);
  });
});

for (const width of [320, 390]) {
  test(`a ${width} px, la hoja de ruta es una línea de tiempo vertical`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/es");
    const steps = page
      .getByRole("list", { name: "Hoja de ruta" })
      .getByRole("listitem");
    await expect(steps).toHaveCount(4);
    const boxes = await steps.evaluateAll((items) =>
      items.map((item) => {
        const { x, y, height } = item.getBoundingClientRect();
        return { x, y, height };
      }),
    );
    for (let i = 1; i < boxes.length; i++) {
      expect(boxes[i].x).toBe(boxes[0].x);
      expect(boxes[i].y).toBeGreaterThanOrEqual(
        boxes[i - 1].y + boxes[i - 1].height - 1,
      );
    }
    // El trazo vertical ya marca el progreso: la barra horizontal sobra.
    await expect(page.getByRole("progressbar")).toBeHidden();
    await expect(page.getByText("fase 3 de 4")).toBeVisible();
  });
}

for (const locale of ["es", "en"]) {
  test(`a 320 px, /${locale} no se desborda a lo ancho`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await page.goto(`/${locale}`);
    const width = await page.evaluate(
      () => document.documentElement.scrollWidth,
    );
    expect(width).toBeLessThanOrEqual(320);
  });
}
