import type { ExperienceContent } from "@/content";

export function Experience({ content }: { content: ExperienceContent }) {
  return (
    <section id="experiencia" aria-labelledby="experience-title">
      <h2 id="experience-title">{content.title}</h2>
      <ol aria-label={content.title}>
        {content.jobs.map((job) => (
          <li key={job.dates}>
            <p>{job.dates}</p>
            <p>
              <strong>
                {job.role} · {job.company}
              </strong>
            </p>
            <p>{job.description}</p>
          </li>
        ))}
      </ol>
      {content.cases.map((item) => (
        <article key={item.title}>
          <p>{item.label}</p>
          <h3>{item.title}</h3>
          <dl>
            <dt>{content.labels.context}</dt>
            <dd>{item.context}</dd>
            <dt>{content.labels.action}</dt>
            <dd>{item.action}</dd>
            <dt>{content.labels.result}</dt>
            <dd>{item.result}</dd>
          </dl>
        </article>
      ))}
    </section>
  );
}
