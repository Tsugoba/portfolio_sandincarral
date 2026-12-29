import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { name } from "./content.mjs";

const require = createRequire(import.meta.url);
const base64 = (path) => readFileSync(path).toString("base64");

// Las mismas fuentes que la web.
const fontFaces = [
  ["ibm-plex-sans", "IBM Plex Sans", 400],
  ["ibm-plex-sans", "IBM Plex Sans", 600],
  ["ibm-plex-sans", "IBM Plex Sans", 700],
  ["ibm-plex-mono", "IBM Plex Mono", 400],
]
  .map(([pkg, family, weight]) => {
    const file = require.resolve(
      `@fontsource/${pkg}/files/${pkg}-latin-${weight}-normal.woff2`,
    );
    return `@font-face { font-family: "${family}"; font-weight: ${weight}; src: url(data:font/woff2;base64,${base64(file)}) format("woff2"); }`;
  })
  .join("\n");

const photo = base64(new URL("../assets/og-photo.jpg", import.meta.url));

const icons = {
  pin: '<path d="M19 10c0 5.8-7 12-7 12s-7-6.2-7-12a7 7 0 0 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 7 10-7"/>',
  linkedin:
    '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 11v6M8 7.5v.01M12 17v-6M12 13.5a2.25 2.25 0 0 1 4.5 0V17"/>',
  github:
    '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
  globe:
    '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z"/>',
};

const escape = (text) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const rich = (text) =>
  escape(text).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

const contactItem = ({ icon, text, href }) => `
  <li><svg viewBox="0 0 24 24" aria-hidden="true">${icons[icon]}</svg>${
    href
      ? `<a href="${href}">${escape(text)}</a>`
      : `<span>${escape(text)}</span>`
  }</li>`;

const asideItem = (item) =>
  typeof item === "string"
    ? `<li>${escape(item)}</li>`
    : `<li class="detailed">${escape(item.name)}<small>${escape(item.detail)}</small></li>`;

const asideSection = ({ title, items }) => `
  <section><h2>${escape(title)}</h2><ul>${items.map(asideItem).join("")}</ul></section>`;

const stage = ({ dates, title, text }) => `
  <li>
    <div class="row"><h4>${escape(title)}</h4><p class="dates">${escape(dates)}</p></div>
    <p>${rich(text)}</p>
  </li>`;

const job =
  (highlightLabel) =>
  ({ current, dates, company, role, text, stages, highlight }) => `
  <li class="${current ? "job current" : "job"}">
    <span class="marker"></span>
    <div class="body">
    <div class="row"><h3>${escape(role)}</h3><p class="dates">${escape(dates)}</p></div>
    <p class="company">${escape(company)}</p>
    <p>${rich(text)}</p>
    ${stages ? `<ul class="stages">${stages.map(stage).join("")}</ul>` : ""}
    ${highlight ? `<p class="highlight"><strong>${escape(highlightLabel)}:</strong> ${escape(highlight)}</p>` : ""}
    </div>
  </li>`;

// Colores del tema claro de la web (app/globals.css); la cabecera usa el oscuro.
const styles = `
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body { width: 210mm; height: 296.9mm; overflow: hidden; background: #fff; color: #12152e; font: 400 12.9px/1.5 "IBM Plex Sans", sans-serif; }
  ul { list-style: none; }
  a { color: inherit; text-decoration: none; }
  strong { font-weight: 600; }

  header { display: flex; align-items: center; gap: 24px; padding: 26px 40px; background: #0d1024; color: #e8eaf6; }
  header img { flex: none; width: 112px; height: 112px; border: 1px solid #2a3056; border-radius: 18px; object-fit: cover; }
  h1 { font-size: 27px; font-weight: 700; line-height: 1.15; letter-spacing: -.01em; }
  .role { margin-top: 3px; color: #a5b4fc; font-size: 14.5px; font-weight: 600; }
  .contact { display: flex; flex-wrap: wrap; gap: 5px 18px; margin-top: 12px; color: #c9cee6; font-size: 11.8px; }
  .contact li { display: flex; align-items: center; gap: 6px; }
  .contact svg { width: 13px; height: 13px; fill: none; stroke: #a5b4fc; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }

  .columns { display: grid; grid-template-columns: minmax(0, 1fr) 186px; gap: 34px; padding: 24px 40px 0; }
  h2 { margin-bottom: 9px; color: #4338ca; font-size: 15.5px; font-weight: 700; line-height: 1.25; }
  main > section + section { margin-top: 22px; }
  .row { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; }
  .dates { flex: none; color: #4b5170; font: 400 10.8px/1.4 "IBM Plex Mono", monospace; }
  h3 { font-size: 14px; font-weight: 700; }
  h4 { font-size: 12.9px; font-weight: 600; }
  .company { margin-bottom: 4px; color: #4b5170; font-weight: 600; }

  /* Línea de tiempo: el puesto actual lleva el punto relleno, como en la web.
     Sin position: los elementos posicionados se pintan al final y el PDF
     dejaría la experiencia fuera de orden para quien lo lee como texto. */
  .job { display: flex; gap: 12px; }
  .marker { display: flex; flex: none; flex-direction: column; align-items: center; width: 10px; padding-top: 5px; }
  .marker::before { content: ""; flex: none; width: 10px; height: 10px; border: 2px solid #4338ca; border-radius: 50%; }
  .job.current .marker::before { background: #4338ca; }
  .job:not(:last-child) .marker::after { content: ""; flex: 1; width: 1px; margin-top: 4px; background: #dadded; }
  .body { flex: 1; min-width: 0; }
  .job:not(:last-child) .body { padding-bottom: 20px; }
  .stages { display: grid; gap: 7px; margin-top: 8px; }
  .highlight { margin-top: 9px; padding: 7px 11px; border-radius: 8px; background: #ecebfa; }
  .highlight strong { color: #4338ca; }

  aside section + section { margin-top: 20px; }
  aside h2 { margin-bottom: 6px; font-size: 13.4px; }
  aside { font-size: 12.1px; }
  aside li + li { margin-top: 3px; }
  aside li.detailed + li.detailed { margin-top: 6px; }
  .studies { margin-top: 4px; }
  small { display: block; color: #4b5170; font-size: 10.8px; line-height: 1.35; }
`;

export function renderCv(lang, content) {
  const { role, contact, aside, profile, experience, project, education } =
    content;
  const fullName = name.join(" ");
  return `<!doctype html>
<html lang="${lang}">
<head><meta charset="utf-8"><title>CV · ${fullName}</title><style>${fontFaces}${styles}</style></head>
<body>
<header>
  <img src="data:image/jpeg;base64,${photo}" alt="${fullName}">
  <div>
    <h1>${fullName}</h1>
    <p class="role">${escape(role)}</p>
    <ul class="contact">${contact.map(contactItem).join("")}</ul>
  </div>
</header>
<div class="columns">
  <main>
    <section><h2>${profile.title}</h2><p>${rich(profile.text)}</p></section>
    <section>
      <h2>${experience.title}</h2>
      <ul>${experience.jobs.map(job(experience.highlightLabel)).join("")}</ul>
    </section>
    <section>
      <h2>${project.title}</h2>
      <div class="row"><h3>${project.name}</h3><p class="dates">${escape(project.status)}</p></div>
      <p>${rich(project.text)}</p>
    </section>
  </main>
  <aside>
    ${aside.map(asideSection).join("")}
    <section>
      <h2>${education.title}</h2>
      <p><strong>${education.degree}</strong></p>
      <small>${education.school}</small>
      <small>${education.dates}</small>
      <p class="studies">${rich(education.text)}</p>
    </section>
  </aside>
</div>
</body>
</html>`;
}
