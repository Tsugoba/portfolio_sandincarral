// Genera los dos CV en public/cv. Uso: npm run cv [carpeta de salida]
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { chromium } from "@playwright/test";
import { cv } from "./content.mjs";
import { renderCv } from "./template.mjs";

const outDir = process.argv[2] ?? "public/cv";
const executablePath = process.env.PW_CHROMIUM_PATH;

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch(executablePath ? { executablePath } : {});
try {
  const page = await browser.newPage({
    viewport: { width: 794, height: 1123 },
  });
  for (const [lang, content] of Object.entries(cv)) {
    await page.setContent(renderCv(lang, content));
    await page.emulateMedia({ media: "print" });
    await page.evaluate(() => document.fonts.ready);
    // El CV ocupa una sola página: si un texto no cabe, mejor fallar que cortarlo.
    const spare = await page.evaluate(() =>
      ["aside", "main"].map((selector) => {
        const column = document.querySelector(selector);
        const end = column.lastElementChild.getBoundingClientRect().bottom;
        return Math.round(document.body.getBoundingClientRect().bottom - end);
      }),
    );
    if (Math.min(...spare) < 24) {
      throw new Error(`El CV (${lang}) no cabe en una página: ${spare} px`);
    }
    const pdf = await page.pdf({
      preferCSSPageSize: true,
      printBackground: true,
      tagged: true,
    });
    const file = `CV-Gustavo-Sandin-Carral-${lang.toUpperCase()}.pdf`;
    await writeFile(join(outDir, file), pdf);
    console.log(
      `${join(outDir, file)}: ${Math.round(pdf.length / 1024)} KB, margen inferior ${spare.join(" y ")} px`,
    );
  }
} finally {
  await browser.close();
}
