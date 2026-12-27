import { expect, test, type Page } from "@playwright/test";
import { getContent } from "../content";
import { locales } from "../i18n/config";

const site = "https://sandincarral.es";

function attr(page: Page, selector: string, name: string) {
  return page.locator(selector).first().getAttribute(name);
}

for (const locale of locales) {
  test(`metadatos SEO correctos en /${locale}`, async ({ page }) => {
    const { meta } = getContent(locale);
    await page.goto(`/${locale}`);

    expect(await attr(page, 'link[rel="canonical"]', "href")).toBe(
      `${site}/${locale}`,
    );
    expect(
      await attr(page, 'link[rel="alternate"][hreflang="es"]', "href"),
    ).toBe(`${site}/es`);
    expect(
      await attr(page, 'link[rel="alternate"][hreflang="en"]', "href"),
    ).toBe(`${site}/en`);
    expect(
      await attr(page, 'link[rel="alternate"][hreflang="x-default"]', "href"),
    ).toBe(`${site}/es`);

    const og = (property: string) =>
      attr(page, `meta[property="${property}"]`, "content");
    expect(await og("og:url")).toBe(`${site}/${locale}`);
    expect(await og("og:type")).toBe("website");
    expect(await og("og:locale")).toBe(locale === "es" ? "es_ES" : "en_US");
    expect(await og("og:title")).toBe(meta.title);
    expect(await og("og:description")).toBe(meta.description);
    expect(await attr(page, 'meta[name="twitter:card"]', "content")).toBe(
      "summary_large_image",
    );
  });
}

test("robots.txt y sitemap.xml se sirven", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain(`Sitemap: ${site}/sitemap.xml`);

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  expect(sitemap.headers()["content-type"]).toContain("xml");
  expect(await sitemap.text()).toContain(`${site}/en`);
});

for (const locale of locales) {
  test(`imagen para compartir en /${locale}`, async ({ page, request }) => {
    const { meta } = getContent(locale);
    await page.goto(`/${locale}`);

    const og = (property: string) =>
      attr(page, `meta[property="${property}"]`, "content");
    const image = await og("og:image");
    expect(image).toMatch(new RegExp(`^${site}/${locale}/`));
    expect(await og("og:image:width")).toBe("1200");
    expect(await og("og:image:height")).toBe("630");
    expect(await og("og:image:alt")).toBe(meta.ogImageAlt);

    const res = await request.get(new URL(image!).pathname);
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("image/png");
  });
}
