import type { HowIWorkContent } from "@/content";
import { CodeWindow } from "../code/CodeWindow";
import { TypedLines, type CodeLine } from "../code/TypedLines";
import { Section } from "./Section";

// El código va en inglés en todos los idiomas; solo se traducen los comentarios.
function codeLines(steps: string[]): CodeLine[] {
  const comment = (i: number): CodeLine => [
    { text: `  // ${steps[i]}`, kind: "comment" },
  ];
  return [
    [
      { text: "async function", kind: "keyword" },
      { text: " deliver(project) {" },
    ],
    comment(0),
    [
      { text: "  const", kind: "keyword" },
      { text: " tasks = understand(project);" },
    ],
    [],
    comment(1),
    [
      { text: "  const", kind: "keyword" },
      { text: " plan = team.agree(tasks);" },
    ],
    [],
    comment(2),
    [
      { text: "  team.on(" },
      { text: "'problem'", kind: "string" },
      { text: ", flagEarly);" },
    ],
    [],
    comment(3),
    [
      { text: "  const", kind: "keyword" },
      { text: " code = write(plan, ai);" },
    ],
    [],
    comment(4),
    [
      { text: "  await", kind: "keyword" },
      { text: " test(" },
      { text: "'vitest'", kind: "string" },
      { text: ", " },
      { text: "'playwright'", kind: "string" },
      { text: ");" },
    ],
    [],
    comment(5),
    [{ text: "  return", kind: "keyword" }, { text: " ship(myReview(code));" }],
    [{ text: "}" }],
  ];
}

export function HowIWork({ content }: { content: HowIWorkContent }) {
  return (
    <Section id="como-trabajo" titleId="how-i-work-title" title={content.title}>
      <CodeWindow title={content.fileName}>
        <TypedLines lines={codeLines(content.steps)} />
      </CodeWindow>
    </Section>
  );
}
