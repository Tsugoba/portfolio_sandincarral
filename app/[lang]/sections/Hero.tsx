import Image from "next/image";
import type { HeroContent } from "@/content";
import styles from "./Hero.module.css";

export function Hero({ content }: { content: HeroContent }) {
  const greeting = content.greeting.replace(/^>\s*/, "");
  return (
    <section className={styles.hero} aria-labelledby="hero-name">
      <div className={styles.text}>
        <h1 id="hero-name" className={styles.greeting}>
          <span className={styles.prompt} aria-hidden="true">
            &gt;{" "}
          </span>
          {greeting}
          <span className={styles.cursor} aria-hidden="true" />
        </h1>
        <p className={styles.headline}>{content.headline}</p>
        <p className={styles.role}>{content.role}</p>
        <p className={styles.summary}>{content.summary}</p>
        <p className={styles.actions}>
          <a className={styles.primary} href="#proyectos">
            {content.viewProjects}
          </a>
          <a className={styles.secondary} href="#contacto">
            {content.contactMe}
          </a>
        </p>
      </div>
      <Image
        className={styles.photo}
        src="/foto-gustavo.png"
        alt={content.photoAlt}
        width={800}
        height={800}
        sizes="(max-width: 820px) 100vw, 380px"
        priority
      />
    </section>
  );
}
