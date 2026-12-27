import { expect, test } from "@playwright/test";

test.describe("móvil", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });

  test("la cabecera cabe en dos filas como mucho", async ({ page }) => {
    await page.goto("/es");
    const header = (await page.getByRole("banner").boundingBox())!;
    expect(header.height).toBeLessThan(130);
    await expect(
      page.getByRole("link", { name: /Gustavo Sandin Carral/ }).first(),
    ).toBeVisible();
  });

  test("el proyecto destacado empieza antes en la página", async ({ page }) => {
    await page.goto("/es");
    const title = (await page
      .getByRole("heading", { level: 2, name: "Proyecto destacado" })
      .boundingBox())!;
    expect(title.y).toBeLessThan(1000);
  });
});

test("solo la fecha del puesto actual va en color de acento", async ({
  page,
}) => {
  await page.goto("/es");
  const colors = await page
    .locator("#experiencia ol > li > p:first-child")
    .evaluateAll((els) => els.map((el) => getComputedStyle(el).color));
  expect(colors[1]).toBe(colors[2]);
  expect(colors[0]).not.toBe(colors[1]);
});

test("el enlace a cómo se hizo la web está en su propia tarjeta junto a Formación", async ({
  page,
}) => {
  await page.goto("/es");
  const card = page.getByRole("region", {
    name: "Hecha con IA, decidida por mí",
  });
  await expect(
    card.getByRole("link", { name: "Cómo construí esta web con IA" }),
  ).toBeVisible();
});

test("easter egg: escribir «claude» muestra la terminal de Claude", async ({
  page,
}) => {
  await page.goto("/en");
  await expect(page.getByText("My pair programmer on this site.")).toHaveCount(
    0,
  );
  await page.locator("body").click({ position: { x: 5, y: 400 } });
  await page.keyboard.type("claude");
  await expect(
    page
      .getByText("My pair programmer on this site.", { exact: false })
      .first(),
  ).toBeAttached();
  await expect(
    page
      .locator(
        "[data-easter-egg] [data-started], [data-easter-egg] [data-typed]",
      )
      .first(),
  ).toBeVisible();
});

test("la consola da una pista a quien curiosea el código", async ({ page }) => {
  const logs: string[] = [];
  page.on("console", (msg) => logs.push(msg.text()));
  await page.goto("/es");
  await expect.poll(() => logs.join("\n")).toContain("claude");
});
