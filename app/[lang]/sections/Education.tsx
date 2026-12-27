import type { EducationContent } from "@/content";

export function Education({ content }: { content: EducationContent }) {
  return (
    <section id="formacion" aria-labelledby="education-title">
      <h2 id="education-title">{content.title}</h2>
      <ul>
        {content.studies.map((study) => (
          <li key={study.name}>
            [{study.period}] <span>{study.name}</span>
          </li>
        ))}
        {content.certifications.map((cert) => (
          <li key={cert.name}>
            [{cert.label}] <span>{cert.name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
