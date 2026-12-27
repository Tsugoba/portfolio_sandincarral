import type { EducationContent } from "@/content";
import { CodeWindow } from "../code/CodeWindow";
import { TypedLines, type CodeLine } from "../code/TypedLines";
import shared from "./section.module.css";

function terminalLines(content: EducationContent): CodeLine[] {
  const entry = (tag: string, name: string): CodeLine => [
    { text: `[${tag}]`, kind: "prompt" },
    { text: ` ${name}` },
  ];
  return [
    [
      { text: "$", kind: "prompt", decorative: true },
      { text: " ls education/studies" },
    ],
    ...content.studies.map((study) => entry(study.period, study.name)),
    [],
    [
      { text: "$", kind: "prompt", decorative: true },
      { text: " ls education/certifications" },
    ],
    ...content.certifications.map((cert) => entry(cert.label, cert.name)),
  ];
}

export function Education({ content }: { content: EducationContent }) {
  return (
    <section
      id="formacion"
      className={shared.section}
      aria-labelledby="education-title"
    >
      <h2 id="education-title" className={shared.title}>
        {content.title}
      </h2>
      <CodeWindow title="terminal">
        <TypedLines lines={terminalLines(content)} />
      </CodeWindow>
    </section>
  );
}
