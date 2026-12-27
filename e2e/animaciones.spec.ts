import { expect, test } from "@playwright/test";

const lastStep = "// 5. La IA ayuda; las decisiones son mías";

// Texto ya escrito: excluye la parte pendiente, que ocupa su sitio pero no se ve.
function typedText(selector: string) {
  return (page: import("@playwright/test").Page) =>
    page.locator(selector).evaluate((pre) => {
      const copy = pre.cloneNode(true) as HTMLElement;
      copy.querySelectorAll("[data-pending]").forEach((el) => el.remove());
      return copy.textContent ?? "";
    });
}
const typedCode = typedText("#como-trabajo pre");
const typedTerminal = typedText("#formacion pre");

test("el bloque de código se escribe al llegar a él", async ({ page }) => {
  const errors: string[] = [];
  page.on(
    "console",
    (msg) => msg.type() === "error" && errors.push(msg.text()),
  );
  page.on("pageerror", (err) => errors.push(err.message));
  await page.goto("/es");
  const code = page.locator("#como-trabajo pre");
  expect(await typedCode(page)).not.toContain(lastStep);
  await code.scrollIntoViewIfNeeded();
  await expect
    .poll(() => typedCode(page), { timeout: 5000 })
    .toContain(lastStep);
  expect(errors).toEqual([]);
});

test("la terminal de formación también se escribe", async ({ page }) => {
  await page.goto("/en");
  await page.locator("#formacion pre").scrollIntoViewIfNeeded();
  await expect
    .poll(() => typedTerminal(page), { timeout: 5000 })
    .toContain("AI For Everyone");
});

test("el bloque no cambia de alto mientras se escribe", async ({ page }) => {
  await page.goto("/es");
  const code = page.locator("#como-trabajo pre");
  const before = (await code.boundingBox())!.height;
  await code.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  const during = (await code.boundingBox())!.height;
  await expect
    .poll(() => typedCode(page), { timeout: 5000 })
    .toContain(lastStep);
  const after = (await code.boundingBox())!.height;
  expect(during).toBe(before);
  expect(after).toBe(before);
});

test.describe("con reducir movimiento", () => {
  test.use({ reducedMotion: "reduce" });

  test("los bloques aparecen completos sin esperar", async ({ page }) => {
    await page.goto("/es");
    await expect(page.locator("#como-trabajo pre")).toContainText(lastStep, {
      timeout: 500,
    });
    await expect(page.locator("#formacion pre")).toContainText(
      "AI For Everyone",
      {
        timeout: 500,
      },
    );
  });
});
