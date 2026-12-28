import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { ContactContent } from "@/content";
import { ContactIcon } from "./ContactIcon";

// En pantallas estrechas se ajusta para que el correo quepa en la tarjeta.
const buttonClass =
  "gap-2 max-sm:px-4.5 max-[360px]:px-3.5 max-[360px]:text-sm";

export function Contact({ content }: { content: ContactContent }) {
  return (
    <Card
      asChild
      className="my-14 flex scroll-mt-22 flex-wrap items-center justify-between gap-6 rounded-2xl p-[clamp(28px,5vw,56px)]"
    >
      <section id="contacto" aria-labelledby="contact-title">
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
            <Button asChild size="lg" className={buttonClass}>
              <a href={`mailto:${content.email}`}>
                <ContactIcon name="email" />
                {content.email}
              </a>
            </Button>
          </li>
          {content.links.map((link) => (
            <li key={link.href}>
              <Button
                asChild
                size="lg"
                variant="outline"
                className={buttonClass}
              >
                <a href={link.href}>
                  <ContactIcon name={link.icon} />
                  {link.label}
                </a>
              </Button>
            </li>
          ))}
        </ul>
      </section>
    </Card>
  );
}
