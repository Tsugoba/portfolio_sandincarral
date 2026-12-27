import Image from "next/image";
import type { HeroContent } from "@/content";
import { TypedLines } from "../code/TypedLines";
import styles from "./Hero.module.css";

export function Hero({ content }: { content: HeroContent }) {
  const greeting = content.greeting.replace(/^>\s*/, "");
  return (
    <section className={styles.hero} aria-labelledby="hero-name">
      <div className={styles.text}>
        <h1 id="hero-name" className={styles.greeting}>
          <TypedLines
            inline
            trigger="load"
            duration={1000}
            lines={[
              [
                { text: "> ", kind: "prompt", decorative: true },
                { text: greeting },
              ],
            ]}
          />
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
        sizes="(max-width: 820px) 112px, 380px"
        preload
        loading="eager"
        fetchPriority="high"
      />
    </section>
  );
}
