import { expect, test } from "@playwright/test";

test.describe("cabecera en móvil", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });

  test("el menú hamburguesa muestra secciones, idioma y tema", async ({
    page,
  }) => {
    await page.goto("/es");
    const header = page.getByRole("banner");
    const burger = header.getByRole("button", { name: "Menú" });
    await expect(burger).toHaveAttribute("aria-expanded", "false");
    await expect(
      header.getByRole("navigation", { name: "Secciones" }),
    ).toBeHidden();
    await burger.click();
    await expect(burger).toHaveAttribute("aria-expanded", "true");
    await expect(
      header.getByRole("navigation", { name: "Secciones" }),
    ).toBeVisible();
    await expect(
      header.getByRole("navigation", { name: "Idioma" }),
    ).toBeVisible();
    await expect(
      header.getByRole("button", { name: "Modo claro" }),
    ).toBeVisible();
  });

  test("el menú se cierra al elegir una sección y con Escape", async ({
    page,
  }) => {
    await page.goto("/es");
    const header = page.getByRole("banner");
    const burger = header.getByRole("button", { name: "Menú" });
    await burger.click();
    await header.getByRole("link", { name: "Experiencia" }).click();
    await expect(burger).toHaveAttribute("aria-expanded", "false");
    await burger.click();
    await page.keyboard.press("Escape");
    await expect(burger).toHaveAttribute("aria-expanded", "false");
    await expect(burger).toBeFocused();
  });

  test("el menú se cierra al tocar fuera, pero no al tocar dentro", async ({
    page,
  }) => {
    await page.goto("/es");
    const header = page.getByRole("banner");
    const burger = header.getByRole("button", { name: "Menú" });
    await burger.tap();
    await header.getByRole("button", { name: "Modo claro" }).tap();
    await expect(burger).toHaveAttribute("aria-expanded", "true");
    await page.touchscreen.tap(195, 800);
    await expect(burger).toHaveAttribute("aria-expanded", "false");
    await expect(
      header.getByRole("navigation", { name: "Secciones" }),
    ).toBeHidden();
    // Tocar fuera no estropea el botón: vuelve a abrir y a cerrar.
    await burger.tap();
    await expect(burger).toHaveAttribute("aria-expanded", "true");
    await burger.tap();
    await expect(burger).toHaveAttribute("aria-expanded", "false");
  });

  test("el menú abierto forma un solo bloque con la cabecera", async ({
    page,
  }) => {
    await page.goto("/es");
    const header = page.getByRole("banner");
    await header.getByRole("button", { name: "Menú" }).click();
    const background = (selector: string) =>
      page
        .locator(selector)
        .evaluate((el) => getComputedStyle(el).backgroundColor);
    // Mismo fondo opaco: el contenido de la página no asoma en la unión.
    await expect
      .poll(
        async () =>
          (await background("header")) === (await background("#site-menu")),
      )
      .toBe(true);
    const headerBox = (await header.boundingBox())!;
    const firstLink = (await header
      .getByRole("link", { name: "Proyectos" })
      .boundingBox())!;
    expect(firstLink.y - (headerBox.y + headerBox.height)).toBeLessThanOrEqual(
      1,
    );
  });

  test("la cabecera queda fija al hacer scroll", async ({ page }) => {
    await page.goto("/es");
    await page.mouse.wheel(0, 2000);
    await page.waitForTimeout(300);
    const box = (await page.getByRole("banner").boundingBox())!;
    expect(Math.abs(box.y)).toBeLessThan(1);
  });
});

test("en escritorio no hay hamburguesa y la cabecera queda fija", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/es");
  const header = page.getByRole("banner");
  await expect(header.getByRole("button", { name: "Menú" })).toBeHidden();
  await page.mouse.wheel(0, 2000);
  await page.waitForTimeout(300);
  expect(Math.abs((await header.boundingBox())!.y)).toBeLessThan(1);
});

test("las anclas no quedan tapadas por la cabecera fija", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/es");
  await page
    .getByRole("banner")
    .getByRole("link", { name: "Experiencia" })
    .click();
  await page.waitForTimeout(600);
  const headerBottom = (await page.getByRole("banner").boundingBox())!;
  const title = (await page
    .getByRole("heading", { level: 2, name: "Experiencia" })
    .boundingBox())!;
  expect(title.y).toBeGreaterThanOrEqual(headerBottom.y + headerBottom.height);
});

for (const width of [840, 960]) {
  test(`a ${width} px, Cómo trabajo y Formación no se estrujan`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/es");
    const how = (await page.locator("#como-trabajo").boundingBox())!;
    const edu = (await page.locator("#formacion").boundingBox())!;
    // O van una debajo de otra, o cada columna tiene al menos 380 px.
    const stacked = edu.y >= how.y + how.height - 1;
    expect(stacked || (how.width >= 380 && edu.width >= 380)).toBe(true);
  });
}
