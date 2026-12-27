import type { ExperienceContent } from "@/content";
import styles from "./Experience.module.css";
import shared from "./section.module.css";

export function Experience({ content }: { content: ExperienceContent }) {
  return (
    <section
      id="experiencia"
      className={shared.section}
      aria-labelledby="experience-title"
    >
      <h2 id="experience-title" className={shared.title}>
        {content.title}
      </h2>
      <ol
        className={`${shared.card} ${styles.jobs}`}
        aria-label={content.title}
      >
        {content.jobs.map((job) => (
          <li key={job.dates}>
            <p className={job.current ? styles.datesCurrent : styles.dates}>
              {job.dates}
            </p>
            <div>
              <p className={styles.role}>
                {job.role} · {job.company}
              </p>
              <p className={styles.description}>{job.description}</p>
            </div>
          </li>
        ))}
      </ol>
      {content.cases.map((item) => (
        <article key={item.title} className={styles.case}>
          <p className={styles.caseLabel}>{item.label}</p>
          <h3 className={styles.caseTitle}>{item.title}</h3>
          <dl className={styles.star}>
            <div className={shared.card}>
              <dt>{content.labels.context}</dt>
              <dd>{item.context}</dd>
            </div>
            <div className={shared.card}>
              <dt>{content.labels.action}</dt>
              <dd>{item.action}</dd>
            </div>
            <div className={`${shared.card} ${styles.result}`}>
              <dt>{content.labels.result}</dt>
              <dd>{item.result}</dd>
            </div>
          </dl>
        </article>
      ))}
    </section>
  );
}
