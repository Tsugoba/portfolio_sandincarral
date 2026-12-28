"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { matchesRhythm, SECRET_RHYTHM } from "@/lib/rhythm";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { BuiltWithAiContent } from "@/content";
import { TypedLines } from "../code/TypedLines";
import { PixelRobot } from "./PixelRobot";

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
  const taps = useRef<number[]>([]);

  // En móvil, sin teclado: tocar la tarjeta con el ritmo tan · tan · tan · ta-tan.
  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    if (revealed || (event.target as HTMLElement).closest("a, button")) return;
    taps.current = [
      ...taps.current.slice(-SECRET_RHYTHM.length),
      event.timeStamp,
    ];
    if (matchesRhythm(taps.current, SECRET_RHYTHM)) setRevealed(true);
  };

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
    <Card asChild className="mt-6 bg-accent p-6">
      <section
        aria-labelledby="built-with-ai-title"
        onPointerDown={onPointerDown}
      >
        <h3 id="built-with-ai-title" className="mb-2 text-xl font-bold">
          {content.title}
        </h3>
        <p className="mb-4.5 text-md text-muted-foreground">
          {content.description}
        </p>
        <Button asChild variant="accent">
          <a href={content.href}>{content.cta}</a>
        </Button>
        <div aria-live="polite" data-easter-egg="">
          {revealed ? (
            <div className="mt-5 flex items-end gap-3.5">
              <PixelRobot />
              {/* Bocadillo con el pico apuntando al robot. */}
              <p className="relative mb-4.5 rounded-xl rounded-bl-sm border bg-card px-4 py-3 font-mono text-sm">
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
    </Card>
  );
}
