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

const greeting = "hola, soy Gustavo Sandin Carral";
const typedGreeting = typedText("h1 [aria-hidden='true']");

test("el saludo se escribe al cargar", async ({ page }) => {
  await page.goto("/es");
  await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName(
    greeting,
  );
  await expect
    .poll(() => typedGreeting(page), { timeout: 3000 })
    .toContain(greeting);
});

test("la hoja de ruta se rellena hasta la fase actual", async ({ page }) => {
  await page.goto("/es");
  const bar = page.getByRole("progressbar");
  await expect(bar).toHaveAttribute("aria-valuetext", "fase 3 de 4");
  await bar.scrollIntoViewIfNeeded();
  await expect
    .poll(
      () =>
        bar.evaluate((el) => {
          const fill = el.firstElementChild!.getBoundingClientRect().width;
          return Math.round((fill / el.getBoundingClientRect().width) * 100);
        }),
      { timeout: 3000 },
    )
    .toBe(63);
});

test("el cambio de tema es suave", async ({ page }) => {
  await page.goto("/es");
  const duration = await page.evaluate(
    () => getComputedStyle(document.body).transitionDuration,
  );
  expect(duration).toContain("0.2s");
});

test.describe("con reducir movimiento (animaciones a, b y c)", () => {
  test.use({ reducedMotion: "reduce" });

  test("todo aparece en su estado final al instante", async ({ page }) => {
    await page.goto("/es");
    expect(await typedGreeting(page)).toContain(greeting);
    const ratio = await page.getByRole("progressbar").evaluate((el) => {
      const fill = el.firstElementChild!.getBoundingClientRect().width;
      return Math.round((fill / el.getBoundingClientRect().width) * 100);
    });
    expect(ratio).toBe(63);
    const duration = await page.evaluate(
      () => getComputedStyle(document.body).transitionDuration,
    );
    expect(duration).toBe("0s");
  });
});

test("el saludo no aparece entero y desaparece antes de escribirse", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const samples: number[] = [];
    (window as unknown as { samples: number[] }).samples = samples;
    const sample = () => {
      const visual = document.querySelector(
        "h1 [aria-hidden='true']",
      ) as HTMLElement | null;
      if (visual) {
        const hidden = getComputedStyle(visual).visibility === "hidden";
        const copy = visual.cloneNode(true) as HTMLElement;
        copy.querySelectorAll("[data-pending]").forEach((el) => el.remove());
        samples.push(hidden ? 0 : (copy.textContent ?? "").trim().length);
      }
      if (samples.length < 200) requestAnimationFrame(sample);
    };
    requestAnimationFrame(sample);
  });
  await page.goto("/es");
  await page.waitForTimeout(1800);
  const samples = await page.evaluate(
    () => (window as unknown as { samples: number[] }).samples,
  );
  const drops = samples.filter((n, i) => i > 0 && n < samples[i - 1]);
  expect(drops).toEqual([]);
  expect(Math.max(...samples)).toBeGreaterThan(20);
});
