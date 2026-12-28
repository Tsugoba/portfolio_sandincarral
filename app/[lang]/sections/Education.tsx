import type { EducationContent } from "@/content";
import { CodeWindow } from "../code/CodeWindow";
import { TypedLines, type CodeLine } from "../code/TypedLines";
import { Section } from "./Section";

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
    [],
    [
      { text: "$", kind: "prompt", decorative: true },
      { text: " ls education/courses" },
    ],
    ...content.courses.map((course) => entry(course.label, course.name)),
  ];
}

export function Education({ content }: { content: EducationContent }) {
  return (
    <Section id="formacion" titleId="education-title" title={content.title}>
      <CodeWindow title="terminal">
        <TypedLines lines={terminalLines(content)} />
      </CodeWindow>
    </Section>
  );
}
