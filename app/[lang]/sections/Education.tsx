import type { EducationContent } from "@/content";
import styles from "./Education.module.css";
import shared from "./section.module.css";

export function Education({ content }: { content: EducationContent }) {
  return (
    <section
      id="formacion"
      className={shared.section}
      aria-labelledby="education-title"
    >
      <h2 id="education-title" className={shared.title}>
        {content.title}
      </h2>
      <ul className={`${shared.card} ${styles.terminal}`}>
        {content.studies.map((study) => (
          <li key={study.name}>
            <span className={styles.tag}>[{study.period}]</span>{" "}
            <span>{study.name}</span>
          </li>
        ))}
        {content.certifications.map((cert) => (
          <li key={cert.name}>
            <span className={styles.tag}>[{cert.label}]</span>{" "}
            <span>{cert.name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
