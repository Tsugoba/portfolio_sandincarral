import type { ContactContent } from "@/content";

const linkClasses =
  "inline-flex min-h-12 items-center rounded-md border px-5 font-semibold";

export function Contact({ content }: { content: ContactContent }) {
  return (
    <section
      id="contacto"
      className="my-14 flex scroll-mt-22 flex-wrap items-center justify-between gap-6 rounded-2xl border bg-card p-[clamp(28px,5vw,56px)]"
      aria-labelledby="contact-title"
    >
      <div>
        <h2
          id="contact-title"
          className="mb-2 text-[clamp(1.625rem,3.5vw,2.5rem)] leading-[1.15] font-bold"
        >
          {content.title}
        </h2>
        <p className="text-muted-foreground">{content.subtitle}</p>
      </div>
      <ul className="flex flex-wrap gap-3">
        <li>
          <a
            className={`${linkClasses} border-transparent bg-primary text-primary-foreground`}
            href={`mailto:${content.email}`}
          >
            {content.email}
          </a>
        </li>
        {content.links.map((link) => (
          <li key={link.href}>
            <a className={linkClasses} href={link.href}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
