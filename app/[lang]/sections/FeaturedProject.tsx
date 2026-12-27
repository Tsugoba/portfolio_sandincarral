import Image from "next/image";
import type { ProjectContent } from "@/content";
import type { Locale } from "@/i18n/config";

const screenshots: Record<Locale, string> = {
  es: "/koban-inicio-es.png",
  en: "/koban-home-en.png",
};

export function FeaturedProject({
  content,
  locale,
}: {
  content: ProjectContent;
  locale: Locale;
}) {
  return (
    <section id="proyectos" aria-labelledby="projects-title">
      <h2 id="projects-title">{content.title}</h2>
      <Image
        src={screenshots[locale]}
        alt={content.screenshotAlt}
        width={1080}
        height={1920}
      />
      <h3>{content.name}</h3>
      <p>{content.description}</p>
      <dl>
        {content.facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
      <h3>{content.roadmap.title}</h3>
      <p>{content.roadmap.phase}</p>
      <ol aria-label={content.roadmap.title}>
        {content.roadmap.steps.map((step) => (
          <li key={step.name} data-status={step.status}>
            {step.name} · {step.statusText}
          </li>
        ))}
      </ol>
    </section>
  );
}
