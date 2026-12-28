"use client";

import {
  Fragment,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

export type CodeToken = {
  text: string;
  kind?: "keyword" | "string" | "comment" | "prompt";
  /** Símbolos decorativos (como «>» o «$») que los lectores de pantalla no leen. */
  decorative?: boolean;
};

export type CodeLine = CodeToken[];

type Props = {
  lines: CodeLine[];
  /** Tiempo total de escritura en ms, sea cual sea la longitud. */
  duration?: number;
  /** "view": empieza al entrar en pantalla. "load": empieza al cargar. */
  trigger?: "view" | "load";
  /** Para usarlo dentro de un encabezado o párrafo: todo en elementos en línea. */
  inline?: boolean;
};

const TICK_MS = 16;

const kindClasses: Record<NonNullable<CodeToken["kind"]>, string> = {
  keyword: "text-code-key",
  string: "text-code-str",
  comment: "text-muted-foreground",
  prompt: "text-primary",
};

const noSubscription = () => () => {};

// Solo se anima si el script de <head> marcó <html class="motion"> (navegador sin
// «reducir movimiento» y con IntersectionObserver). En el servidor, nunca.
function canAnimate() {
  return document.documentElement.classList.contains("motion");
}

// Posición de inicio de cada token en el texto completo (los saltos de línea cuentan 1).
function withOffsets(lines: CodeLine[]) {
  let offset = 0;
  return lines.map((line, i) => {
    const tokens = line.map((token) => {
      const start = offset;
      offset += token.text.length;
      return { ...token, start };
    });
    const newlineAt = i < lines.length - 1 ? offset++ : -1;
    return { tokens, newlineAt };
  });
}

export function TypedLines({
  lines,
  duration = 2000,
  trigger = "view",
  inline = false,
}: Props) {
  const fullText = lines
    .map((line) => line.map((token) => token.text).join(""))
    .join("\n");
  const total = fullText.length;
  const readerText = lines
    .map((line) =>
      line
        .filter((token) => !token.decorative)
        .map((token) => token.text)
        .join("")
        .trim(),
    )
    .join("\n");
  const animate = useSyncExternalStore(noSubscription, canAnimate, () => false);
  const [typed, setTyped] = useState(0);
  const [finished, setFinished] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!animate || finished) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const start = () => {
      if (timer) return;
      const startedAt = Date.now();
      timer = setInterval(() => {
        const next = Math.min(
          total,
          Math.ceil(((Date.now() - startedAt) / duration) * total),
        );
        setTyped(next);
        if (next >= total) {
          clearInterval(timer);
          setFinished(true);
        }
      }, TICK_MS);
    };
    if (trigger === "load") {
      start();
      return () => clearInterval(timer);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          start();
        }
      },
      { threshold: 0.4 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => {
      observer.disconnect();
      clearInterval(timer);
    };
  }, [animate, finished, total, duration, trigger]);

  const shown = animate && !finished ? typed : total;
  // Con html.motion, el CSS oculta el texto hasta que empieza a escribirse, para
  // que no se vea entero un instante antes de animarse.
  const started = animate && (typed > 0 || finished);
  // El cursor no ocupa sitio en la línea: si lo hiciera, al pasar por una línea
  // llena la partiría en dos y movería todo lo que hay debajo.
  const cursor = (
    <span className="relative">
      <span
        className={`absolute bottom-[0.075em] left-0.5 h-[1.1em] w-2 bg-primary ${
          shown < total ? "" : "motion-safe:animate-cursor"
        }`}
      />
    </span>
  );
  const Wrapper = inline ? "span" : "div";
  const Visual = inline ? "span" : "pre";
  return (
    <Wrapper
      ref={ref as never}
      className="relative"
      data-typed=""
      data-started={started ? "" : undefined}
    >
      <span className="sr-only" data-full-text="">
        {readerText}
      </span>
      <Visual
        className={
          inline
            ? "whitespace-pre-wrap"
            : "px-5.5 py-5 font-mono text-sm leading-[1.85] wrap-anywhere whitespace-pre-wrap"
        }
        aria-hidden="true"
      >
        {withOffsets(lines).map(({ tokens, newlineAt }, i) => (
          <Fragment key={i}>
            {tokens.map((token, j) => {
              const cut = Math.min(
                token.text.length,
                Math.max(0, shown - token.start),
              );
              const typedPart = token.text.slice(0, cut);
              const pendingPart = token.text.slice(cut);
              const cursorHere =
                shown >= token.start && shown < token.start + token.text.length;
              const kind = token.kind && kindClasses[token.kind];
              return (
                <Fragment key={j}>
                  {typedPart ? <span className={kind}>{typedPart}</span> : null}
                  {cursorHere ? cursor : null}
                  {pendingPart ? (
                    <span className="invisible" data-pending="">
                      {pendingPart}
                    </span>
                  ) : null}
                </Fragment>
              );
            })}
            {newlineAt >= 0 && shown === newlineAt ? cursor : null}
            {newlineAt >= 0 ? "\n" : null}
          </Fragment>
        ))}
        {shown >= total ? cursor : null}
      </Visual>
    </Wrapper>
  );
}
