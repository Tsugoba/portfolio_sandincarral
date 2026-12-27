import type { HowIWorkContent } from "@/content";
import { CodeWindow } from "../code/CodeWindow";
import { TypedLines, type CodeLine } from "../code/TypedLines";
import styles from "./HowIWork.module.css";
import shared from "./section.module.css";

const REPO_README = "https://github.com/Tsugoba/portfolio_sandincarral#readme";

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
    <section
      id="como-trabajo"
      className={shared.section}
      aria-labelledby="how-i-work-title"
    >
      <h2 id="how-i-work-title" className={shared.title}>
        {content.title}
      </h2>
      <CodeWindow title={content.fileName}>
        <TypedLines lines={codeLines(content.steps)} />
      </CodeWindow>
      <p className={styles.link}>
        <a href={REPO_README}>{content.aiLink}</a>
      </p>
    </section>
  );
}
