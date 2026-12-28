import { Card } from "@/components/ui/card";
import type { ExperienceContent } from "@/content";
import { Section } from "./Section";

export function Experience({ content }: { content: ExperienceContent }) {
  return (
    <Section id="experiencia" titleId="experience-title" title={content.title}>
      <Card asChild className="mb-12 divide-y">
        <ol aria-label={content.title}>
          {content.jobs.map((job) => (
            <li
              key={job.dates}
              className="grid grid-cols-[190px_minmax(0,1fr)] gap-x-8 gap-y-2 px-7 py-5.5 max-md:grid-cols-1 max-md:p-5"
            >
              {/* Solo el puesto actual usa el acento: el color indica estado, no decora. */}
              <p
                className={`font-mono text-sm tabular-nums ${
                  job.current ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {job.dates}
              </p>
              <div>
                <p className="font-bold">
                  {job.role} · {job.company}
                </p>
                <p className="mt-0.5 max-w-[44em] text-base text-muted-foreground">
                  {job.description}
                </p>
                {job.stages && (
                  <ul className="mt-4 grid max-w-[44em] gap-4">
                    {job.stages.map((stage) => (
                      <li key={stage.dates}>
                        <p className="font-mono text-sm text-muted-foreground tabular-nums">
                          {stage.dates}
                        </p>
                        <p className="font-bold">{stage.title}</p>
                        <p className="text-base text-muted-foreground">
                          {stage.description}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </Card>
      {content.cases.map((item) => (
        <article key={item.title} className="not-last:mb-10">
          <p className="text-sm text-muted-foreground">{item.label}</p>
          <h3 className="mt-1 mb-4 text-2xl font-bold">{item.title}</h3>
          <dl className="grid grid-cols-3 gap-4 max-md:grid-cols-1">
            <CaseStep label={content.labels.context} text={item.context} />
            <CaseStep label={content.labels.action} text={item.action} />
            <CaseStep
              label={content.labels.result}
              text={item.result}
              highlighted
            />
          </dl>
        </article>
      ))}
    </Section>
  );
}

function CaseStep({
  label,
  text,
  highlighted = false,
}: {
  label: string;
  text: string;
  highlighted?: boolean;
}) {
  return (
    <Card className={highlighted ? "bg-accent px-6 py-5.5" : "px-6 py-5.5"}>
      <dt className="mb-1.5 font-mono text-xs text-primary">{label}</dt>
      <dd className="text-base">{text}</dd>
    </Card>
  );
}
