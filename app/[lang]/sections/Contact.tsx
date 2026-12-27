import type { ContactContent } from "@/content";

export function Contact({ content }: { content: ContactContent }) {
  return (
    <section id="contacto" aria-labelledby="contact-title">
      <h2 id="contact-title">{content.title}</h2>
      <p>{content.subtitle}</p>
      <ul>
        <li>
          <a href={`mailto:${content.email}`}>{content.email}</a>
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
