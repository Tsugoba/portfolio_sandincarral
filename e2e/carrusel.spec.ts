import { expect, test, type Page } from "@playwright/test";
import { getContent } from "../content";
import { locales } from "../i18n/config";

function carousel(page: Page, locale: (typeof locales)[number]) {
  const { gallery } = getContent(locale).project;
  const list = page.getByRole("list", { name: gallery.label });
  return {
    gallery,
    list,
    previous: page.getByRole("button", { name: gallery.previous }),
    next: page.getByRole("button", { name: gallery.next }),
    // Distancia del centro de una captura al centro del carrusel.
    offset: (index: number) =>
      list.evaluate((el, i) => {
        const box = el.getBoundingClientRect();
        const slide = el.children[i].getBoundingClientRect();
        return Math.abs(slide.x + slide.width / 2 - (box.x + box.width / 2));
      }, index),
  };
}

for (const locale of locales) {
  test(`el carrusel de /${locale} recorre las 5 capturas`, async ({ page }) => {
    await page.goto(`/${locale}`);
    const { gallery, list, previous, next, offset } = carousel(page, locale);
    const total = gallery.screenshots.length;
    expect(total).toBe(5);
    await expect(previous).toHaveAttribute("aria-disabled", "true");
    for (let i = 1; i < total; i++) {
      await next.click();
      await expect(
        page.getByText(`${i + 1} ${gallery.of} ${total}`, { exact: true }),
      ).toBeVisible();
      await expect.poll(() => offset(i)).toBeLessThan(2);
      const image = list.getByRole("img", { name: gallery.screenshots[i].alt });
      await expect
        .poll(() => image.evaluate((el: HTMLImageElement) => el.naturalWidth))
        .toBeGreaterThan(0);
    }
    await expect(next).toHaveAttribute("aria-disabled", "true");
    await previous.click();
    await expect.poll(() => offset(total - 2)).toBeLessThan(2);
  });
}

test("dos clics seguidos avanzan dos capturas", async ({ page }) => {
  await page.goto("/es");
  const { next, offset } = carousel(page, "es");
  await next.click();
  await next.click();
  await expect.poll(() => offset(2)).toBeLessThan(2);
  await expect(page.getByText("3 de 5", { exact: true })).toBeVisible();
});

test("al deslizar, el contador sigue a la captura visible", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/es");
  const { list, offset } = carousel(page, "es");
  await list.evaluate((el) => el.scrollTo({ left: 0.9 * 256 }));
  await expect(page.getByText("2 de 5", { exact: true })).toBeVisible();
  await expect.poll(() => offset(1)).toBeLessThan(2);
});

test("con el navegador a tirones no se pierde ningún clic", async ({
  page,
}) => {
  await page.goto("/es");
  const { list } = carousel(page, "es");
  await list.scrollIntoViewIfNeeded();
  // Bloquea el hilo principal 150 ms cada vez, como un móvil lento, y pulsa
  // «siguiente» en cuanto la captura anterior queda centrada.
  await list.evaluate(async (el) => {
    const jank = setInterval(() => {
      const start = performance.now();
      while (performance.now() - start < 150);
    }, 160);
    const next = el.parentElement!.querySelectorAll("button")[1];
    for (let i = 1; i < el.children.length; i++) {
      next.click();
      const deadline = performance.now() + 4000;
      const offset = () => {
        const box = el.getBoundingClientRect();
        const slide = el.children[i].getBoundingClientRect();
        return Math.abs(slide.x + slide.width / 2 - box.x - box.width / 2);
      };
      while (offset() > 2 && performance.now() < deadline) {
        await new Promise((resolve) => requestAnimationFrame(resolve));
      }
    }
    clearInterval(jank);
  });
  await expect(page.getByText("5 de 5", { exact: true })).toBeVisible();
});
