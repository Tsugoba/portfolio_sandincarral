import { readFileSync } from "node:fs";
import { render, screen, within } from "@testing-library/react";
import { getContent } from "@/content";
import { BuiltWithAi } from "./sections/BuiltWithAi";
import { Contact } from "./sections/Contact";
import { Education } from "./sections/Education";
import { Experience } from "./sections/Experience";
import { FeaturedProject } from "./sections/FeaturedProject";
import { Hero } from "./sections/Hero";
import { HowIWork } from "./sections/HowIWork";

describe.each(["es", "en"] as const)("portada en %s", (locale) => {
  const content = getContent(locale);

  test("la tarjeta de IA enlaza al README de su idioma, a una sección que existe", () => {
    render(<BuiltWithAi content={content.builtWithAi} />);
    const link = screen.getByRole("link", { name: content.builtWithAi.cta });
    const file = locale === "es" ? "README.md" : "README.en.md";
    const [path, anchor] = link.getAttribute("href")!.split("#");
    expect(path).toBe(
      "https://github.com/Tsugoba/portfolio_sandincarral" +
        (locale === "es" ? "" : `/blob/main/${file}`),
    );
    // GitHub crea el ancla con el título en minúsculas y guiones.
    const anchors = readFileSync(file, "utf8")
      .split("\n")
      .filter((line) => line.startsWith("## "))
      .map((line) => line.slice(3).toLowerCase().replaceAll(" ", "-"));
    expect(anchors).toContain(anchor);
  });

  test("el h1 es el nombre", () => {
    render(<Hero content={content.hero} />);
    expect(
      screen.getByRole("heading", { level: 1, name: /Gustavo Sandín Carral/ }),
    ).toBeInTheDocument();
    expect(screen.getByText(content.hero.headline)).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: content.hero.photoAlt }),
    ).toBeInTheDocument();
  });

  test("proyecto destacado con captura y hoja de ruta", () => {
    render(<FeaturedProject content={content.project} />);
    expect(
      screen.getByRole("heading", { level: 2, name: content.project.title }),
    ).toBeInTheDocument();
    const gallery = screen.getByRole("list", {
      name: content.project.gallery.label,
    });
    expect(within(gallery).getAllByRole("img")).toHaveLength(5);
    const roadmap = screen.getByRole("list", {
      name: content.project.roadmap.title,
    });
    expect(within(roadmap).getAllByRole("listitem")).toHaveLength(4);
  });

  test("experiencia con 3 puestos y 2 casos", () => {
    render(<Experience content={content.experience} />);
    expect(
      screen.getByRole("heading", { level: 2, name: content.experience.title }),
    ).toBeInTheDocument();
    const jobs = screen.getByRole("list", { name: content.experience.title });
    // Solo los hijos directos: las etapas de un puesto son una lista anidada.
    expect(jobs.children).toHaveLength(3);
    const stages = content.experience.jobs[0].stages ?? [];
    expect(stages).toHaveLength(2);
    for (const stage of stages) {
      expect(within(jobs).getByText(stage.title)).toBeInTheDocument();
    }
    for (const item of content.experience.cases) {
      expect(
        screen.getByRole("heading", { level: 3, name: item.title }),
      ).toBeInTheDocument();
      expect(screen.getByText(item.result)).toBeInTheDocument();
    }
  });

  test("cómo trabajo y formación", () => {
    render(
      <>
        <HowIWork content={content.howIWork} />
        <Education content={content.education} />
      </>,
    );
    expect(
      screen.getByRole("heading", { level: 2, name: content.howIWork.title }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: content.education.title }),
    ).toBeInTheDocument();
    const fullTexts = Array.from(
      document.querySelectorAll("[data-full-text]"),
    ).map((el) => el.textContent);
    expect(fullTexts[0]).toContain(content.howIWork.steps[3]);
    expect(fullTexts[1]).toContain(content.education.certifications[0].name);
  });

  test("contacto con email", () => {
    render(<Contact content={content.contact} />);
    expect(
      screen.getByRole("link", { name: "gustavo@sandincarral.es" }),
    ).toHaveAttribute("href", "mailto:gustavo@sandincarral.es");
  });
});
