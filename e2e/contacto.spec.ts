import { expect, test } from "@playwright/test";

test("cada botón de contacto lleva su icono", async ({ page }) => {
  await page.goto("/es");
  const contact = page.locator("#contacto");
  for (const [name, icon] of [
    ["gustavo@sandincarral.es", "email"],
    ["LinkedIn", "linkedin"],
    ["GitHub", "github"],
    ["CV (PDF)", "cv"],
  ]) {
    const link = contact.getByRole("link", { name, exact: true });
    await expect(link.locator(`svg[data-icon="${icon}"]`)).toBeVisible();
  }
});

for (const width of [320, 341, 360, 361, 390]) {
  test(`los botones de contacto caben en la tarjeta a ${width} px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/es");
    const overflow = await page.locator("#contacto").evaluate((card) => {
      const limit =
        card.getBoundingClientRect().right -
        parseFloat(getComputedStyle(card).paddingRight);
      return Math.max(
        ...[...card.querySelectorAll("a")].map(
          (a) => a.getBoundingClientRect().right - limit,
        ),
      );
    });
    expect(overflow).toBeLessThanOrEqual(1);
  });
}
