import Image from "next/image";
import type { HeroContent } from "@/content";

export function Hero({ content }: { content: HeroContent }) {
  return (
    <section aria-labelledby="hero-name">
      <p>{content.greeting}</p>
      <h1 id="hero-name">Gustavo Sandin Carral</h1>
      <p>
        <strong>{content.headline}</strong>
      </p>
      <p>{content.role}</p>
      <p>{content.summary}</p>
      <p>
        <a href="#proyectos">{content.viewProjects}</a>{" "}
        <a href="#contacto">{content.contactMe}</a>
      </p>
      <Image
        src="/foto-gustavo.png"
        alt={content.photoAlt}
        width={800}
        height={800}
        priority
      />
    </section>
  );
}
