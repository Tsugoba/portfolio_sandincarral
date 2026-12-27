import type { HowIWorkContent } from "@/content";
import shared from "./section.module.css";
import styles from "./HowIWork.module.css";

const REPO_README = "https://github.com/Tsugoba/portfolio_sandincarral#readme";

export function HowIWork({ content }: { content: HowIWorkContent }) {
  return (
    <section
      id="como-trabajo"
      className={shared.section}
      aria-labelledby="how-i-work-title"
    >
      <h2 id="how-i-work-title" className={shared.title}>
        {content.title}
      </h2>
      <figure className={`${shared.card} ${styles.code}`}>
        <figcaption>{content.fileName}</figcaption>
        <ol>
          {content.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </figure>
      <p className={styles.link}>
        <a href={REPO_README}>{content.aiLink}</a>
      </p>
    </section>
  );
}
