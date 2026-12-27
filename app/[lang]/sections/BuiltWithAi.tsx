"use client";

import { useEffect, useState } from "react";
import type { BuiltWithAiContent } from "@/content";
import { TypedLines } from "../code/TypedLines";
import { PixelRobot } from "./PixelRobot";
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
            <PixelRobot />
            <p className={styles.bubble}>
              <TypedLines
                inline
                trigger="load"
                duration={1600}
                lines={[[{ text: content.easterEgg }]]}
              />
            </p>
          </div>
        ) : null}
      </div>
    </section>
  );
}
