"use client";

import { useEffect, useState } from "react";
import type { BuiltWithAiContent } from "@/content";
import { TypedLines, type CodeLine } from "../code/TypedLines";
import { CodeWindow } from "../code/CodeWindow";
import styles from "./BuiltWithAi.module.css";

const REPO_README = "https://github.com/Tsugoba/portfolio_sandincarral#readme";
const SECRET = "claude";

function isTypingField(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
  );
}

function easterEggLines(lines: string[]): CodeLine[] {
  return lines.map((line) =>
    line.startsWith("$ ")
      ? [
          { text: "$", kind: "prompt", decorative: true },
          { text: line.slice(1) },
        ]
      : [{ text: line, kind: "comment" }],
  );
}

export function BuiltWithAi({ content }: { content: BuiltWithAiContent }) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    console.info(content.consoleHint);
  }, [content.consoleHint]);

  useEffect(() => {
    if (revealed) return;
    let typed = "";
    const onKey = (event: KeyboardEvent) => {
      if (isTypingField(event.target) || event.key.length !== 1) return;
      typed = (typed + event.key.toLowerCase()).slice(-SECRET.length);
      if (typed === SECRET) setRevealed(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [revealed]);

  return (
    <section className={styles.card} aria-labelledby="built-with-ai-title">
      <h3 id="built-with-ai-title" className={styles.title}>
        {content.title}
      </h3>
      <p className={styles.description}>{content.description}</p>
      <a className={styles.cta} href={REPO_README}>
        {content.cta}
      </a>
      <div aria-live="polite" data-easter-egg="">
        {revealed ? (
          <div className={styles.egg}>
            <CodeWindow title="claude">
              <TypedLines
                trigger="load"
                duration={1400}
                lines={easterEggLines(content.easterEgg)}
              />
            </CodeWindow>
          </div>
        ) : null}
      </div>
    </section>
  );
}
