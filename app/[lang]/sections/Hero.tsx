import Image from "next/image";
import type { HeroContent } from "@/content";
import { TypedLines } from "../code/TypedLines";

export function Hero({ content }: { content: HeroContent }) {
  const greeting = content.greeting.replace(/^>\s*/, "");
  return (
    <section
      className="grid grid-cols-[minmax(0,3fr)_minmax(0,2fr)] items-center gap-14 py-[clamp(40px,8vw,96px)] max-md:grid-cols-1 max-md:gap-5 max-md:pt-6"
      aria-labelledby="hero-name"
    >
      <div>
        <h1
          id="hero-name"
          className="mb-5 font-mono text-base font-medium text-primary"
        >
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
        <p className="text-[clamp(2.375rem,5vw,3.875rem)] leading-[1.08] font-bold tracking-[-0.02em]">
          {content.headline}
        </p>
        <p className="mt-5 font-semibold">{content.role}</p>
        <p className="mt-3 max-w-[36em] text-muted-foreground">
          {content.summary}
        </p>
        <p className="mt-8 flex flex-wrap gap-3">
          <a
            className="inline-flex min-h-12 items-center rounded-md bg-primary px-5.5 font-semibold text-primary-foreground"
            href="#proyectos"
          >
            {content.viewProjects}
          </a>
          <a
            className="inline-flex min-h-12 items-center rounded-md border px-5.5 font-semibold"
            href="#contacto"
          >
            {content.contactMe}
          </a>
        </p>
      </div>
      <Image
        className="aspect-4/5 w-full max-w-95 justify-self-center rounded-3xl border object-cover object-[55%_center] max-md:order-first max-md:aspect-square max-md:w-28 max-md:justify-self-start max-md:rounded-2xl"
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
