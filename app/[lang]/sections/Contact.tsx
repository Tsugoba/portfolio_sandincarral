import type { ContactContent } from "@/content";
import styles from "./Contact.module.css";

export function Contact({ content }: { content: ContactContent }) {
  return (
    <section
      id="contacto"
      className={styles.contact}
      aria-labelledby="contact-title"
    >
      <div>
        <h2 id="contact-title" className={styles.title}>
          {content.title}
        </h2>
        <p className={styles.subtitle}>{content.subtitle}</p>
      </div>
      <ul className={styles.links}>
        <li>
          <a className={styles.primary} href={`mailto:${content.email}`}>
            {content.email}
          </a>
        </li>
        {content.links.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}
