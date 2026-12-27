import Image from "next/image";
import type { ProjectContent } from "@/content";
import type { Locale } from "@/i18n/config";
import styles from "./FeaturedProject.module.css";
import { RoadmapBar } from "./RoadmapBar";
import shared from "./section.module.css";

const screenshots: Record<Locale, string> = {
  es: "/koban-inicio-es.png",
  en: "/koban-home-en.png",
};

// Hasta la mitad de la fase en curso: (fases hechas + 0,5) / total.
function progress(content: ProjectContent) {
  const steps = content.roadmap.steps;
  const done = steps.filter((step) => step.status === "done").length;
  const current = steps.some((step) => step.status === "in-progress") ? 0.5 : 0;
  return ((done + current) / steps.length) * 100;
}

export function FeaturedProject({
  content,
  locale,
}: {
  content: ProjectContent;
  locale: Locale;
}) {
  return (
    <section
      id="proyectos"
      className={shared.section}
      aria-labelledby="projects-title"
    >
      <h2 id="projects-title" className={shared.title}>
        {content.title}
      </h2>
      <div className={`${shared.card} ${styles.project}`}>
        <div className={styles.body}>
          <div className={styles.screen}>
            <Image
              src={screenshots[locale]}
              alt={content.screenshotAlt}
              width={1080}
              height={1920}
              sizes="240px"
            />
          </div>
          <div>
            <h3 className={styles.name}>{content.name}</h3>
            <p className={styles.description}>{content.description}</p>
            <dl className={styles.facts}>
              {content.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className={styles.roadmap}>
          <div className={styles.roadmapHead}>
            <h3>{content.roadmap.title}</h3>
            <p>{content.roadmap.phase}</p>
          </div>
          <RoadmapBar
            percent={progress(content)}
            name={content.roadmap.title}
            label={content.roadmap.phase}
          />
          <ol aria-label={content.roadmap.title}>
            {content.roadmap.steps.map((step) => (
              <li key={step.name} data-status={step.status}>
                <span className={styles.stepName}>{step.name}</span>
                <span className={styles.stepStatus}>{step.statusText}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
