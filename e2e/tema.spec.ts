import { expect, test } from "@playwright/test";

test("el tema se fija en el HTML antes de cargar JavaScript", async ({
  request,
}) => {
  const html = await (await request.get("/es")).text();
  const head = html.slice(html.indexOf("<head>"), html.indexOf("</head>"));
  expect(head).toContain("localStorage");
  expect(head).toContain("dataset.theme");
});

test("abre en modo oscuro", async ({ page }) => {
  await page.goto("/es");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("el modo claro se recuerda al recargar y no hay errores", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on(
    "console",
    (msg) => msg.type() === "error" && errors.push(msg.text()),
  );
  page.on("pageerror", (err) => errors.push(err.message));
  await page.goto("/es");
  await page.getByRole("button", { name: "Modo claro" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.getByRole("button", { name: "Modo oscuro" })).toBeVisible();
  expect(errors).toEqual([]);
});

test("el 404 respeta el tema claro guardado", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("theme", "light"));
  await page.goto("/es/no-existe");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  const left = await page
    .getByRole("heading", { level: 1, name: "Página no encontrada" })
    .boundingBox();
  expect(left!.x).toBeGreaterThan(8);
});
