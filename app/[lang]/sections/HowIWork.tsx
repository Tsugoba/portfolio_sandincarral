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
      { text: " plan = sortTasks(project);" },
    ],
    [],
    comment(1),
    [{ text: "  assign(plan, team);" }],
    [],
    comment(2),
    [
      { text: "  teamChannels.on(" },
      { text: "'problem'", kind: "string" },
      { text: ", flagEarly);" },
    ],
    [],
    comment(3),
    [
      { text: "  await", kind: "keyword" },
      { text: " test({ vitest: " },
      { text: "true", kind: "keyword" },
      { text: ", playwright: " },
      { text: "true", kind: "keyword" },
      { text: " });" },
    ],
    [],
    comment(4),
    [{ text: "  return", kind: "keyword" }, { text: " ship(review(plan));" }],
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
