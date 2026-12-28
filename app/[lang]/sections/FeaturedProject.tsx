import { Card } from "@/components/ui/card";
import type { ProjectContent } from "@/content";
import { RoadmapBar } from "./RoadmapBar";
import { RoadmapSteps } from "./RoadmapSteps";
import { ScreenshotCarousel } from "./ScreenshotCarousel";
import { Section } from "./Section";

// Hasta la mitad de la fase en curso: (fases hechas + 0,5) / total.
function progress(content: ProjectContent) {
  const steps = content.roadmap.steps;
  const done = steps.filter((step) => step.status === "done").length;
  const current = steps.some((step) => step.status === "in-progress") ? 0.5 : 0;
  return ((done + current) / steps.length) * 100;
}

export function FeaturedProject({ content }: { content: ProjectContent }) {
  return (
    <Section id="proyectos" titleId="projects-title" title={content.title}>
      <Card className="p-[clamp(22px,4vw,40px)]">
        <div className="grid grid-cols-[340px_minmax(0,1fr)] items-center gap-10 max-md:grid-cols-1 max-md:gap-7">
          <ScreenshotCarousel gallery={content.gallery} />
          <div>
            <h3 className="mb-2 text-[clamp(1.75rem,3vw,2.375rem)] font-bold">
              {content.name}
            </h3>
            <p className="mb-6 max-w-[34em] text-muted-foreground">
              {content.description}
            </p>
            <dl className="grid gap-2.5 text-base">
              {content.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="grid grid-cols-[110px_1fr] gap-4"
                >
                  <dt className="text-muted-foreground">{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            {/* Discreto, pero con 44 px de alto para pulsarlo bien. */}
            <a
              className="mt-3 inline-flex min-h-11 items-center text-sm text-muted-foreground underline decoration-border underline-offset-4 hover:text-foreground hover:decoration-current"
              href={content.privacy.href}
            >
              {content.privacy.label}
            </a>
          </div>
        </div>
        <div className="mt-8 border-t pt-7">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-lg font-bold">{content.roadmap.title}</h3>
            <p className="font-mono text-xs text-muted-foreground">
              {content.roadmap.phase}
            </p>
          </div>
          <RoadmapBar
            percent={progress(content)}
            name={content.roadmap.title}
            label={content.roadmap.phase}
          />
          <RoadmapSteps
            label={content.roadmap.title}
            steps={content.roadmap.steps}
          />
        </div>
      </Card>
    </Section>
  );
}
