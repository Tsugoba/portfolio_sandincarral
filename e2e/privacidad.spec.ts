import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const site = "https://sandincarral.es";
const pages = [
  {
    locale: "es",
    path: "/koban/privacidad",
    title: "Política de privacidad de Koban",
  },
  { locale: "en", path: "/koban/privacy", title: "Koban privacy policy" },
];

for (const { locale, path, title } of pages) {
  test(`${path} responde en su URL, sin redirigir`, async ({ request }) => {
    const res = await request.get(path, { maxRedirects: 0 });
    expect(res.status()).toBe(200);
    const html = await res.text();
    expect(html).toContain(`<html lang="${locale}"`);
    expect(html).toMatch(new RegExp(`<h1[^>]*>${title}</h1>`));
  });

  test(`${path} tiene título, canónica e idiomas`, async ({ page }) => {
    // Con barra final, como la enlazaba la web anterior.
    await page.goto(`${path}/`);
    await expect(page).toHaveURL(path);
    await expect(page).toHaveTitle(title);
    const href = (selector: string) =>
      page.locator(selector).getAttribute("href");
    expect(await href('link[rel="canonical"]')).toBe(site + path);
    for (const other of pages) {
      expect(
        await href(`link[hreflang="${other.locale}"][rel="alternate"]`),
      ).toBe(site + other.path);
    }
  });

  for (const theme of ["dark", "light"]) {
    test(`${path} es accesible y cabe en móvil (${theme})`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: 320, height: 700 });
      await page.addInitScript((t) => localStorage.setItem("theme", t), theme);
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(path);
      const { violations } = await new AxeBuilder({ page }).analyze();
      const serious = violations.filter((v) =>
        ["serious", "critical"].includes(v.impact ?? ""),
      );
      expect(serious.map((v) => v.id)).toEqual([]);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(320);
    });
  }
}

test("el selector de idioma cambia entre las dos políticas", async ({
  page,
}) => {
  await page.goto("/koban/privacidad");
  await page.getByRole("link", { name: "EN", exact: true }).click();
  await expect(page).toHaveURL("/koban/privacy");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.getByRole("link", { name: "ES", exact: true }).click();
  await expect(page).toHaveURL("/koban/privacidad");
});

for (const { locale, path, title } of pages) {
  test(`la tarjeta de Koban en /${locale} enlaza a ${path}`, async ({
    page,
  }) => {
    await page.goto(`/${locale}`);
    await page
      .locator("#proyectos")
      .getByRole("link", { name: /^(Política de privacidad|Privacy policy)$/ })
      .click();
    await expect(page).toHaveURL(path);
    await expect(
      page.getByRole("heading", { level: 1, name: title }),
    ).toBeVisible();
  });
}
