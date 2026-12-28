"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import type { ProjectContent } from "@/content";

// Carrusel sobre el desplazamiento nativo: se desliza con el dedo, el trackpad
// o el teclado, y los botones solo mueven ese mismo desplazamiento.
export function ScreenshotCarousel({
  gallery,
}: {
  gallery: ProjectContent["gallery"];
}) {
  const { screenshots } = gallery;
  const track = useRef<HTMLUListElement>(null);
  const settle = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [index, setIndex] = useState(0);
  const last = screenshots.length - 1;

  useEffect(() => () => clearTimeout(settle.current), []);

  function goTo(target: number) {
    const list = track.current;
    if (!list || target < 0 || target > last) return;
    const slide = list.children[target] as HTMLElement;
    clearTimeout(settle.current);
    setIndex(target);
    list.scrollTo({
      left: slide.offsetLeft - (list.clientWidth - slide.offsetWidth) / 2,
    });
  }

  // Se espera a que el desplazamiento pare: así el contador no pasa por las
  // capturas intermedias ni deshace el avance de un clic a medio camino.
  function onScroll() {
    clearTimeout(settle.current);
    settle.current = setTimeout(() => {
      const list = track.current;
      if (!list) return;
      const center = list.scrollLeft + list.clientWidth / 2;
      const distances = Array.from(list.children, (child) => {
        const slide = child as HTMLElement;
        return Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - center);
      });
      const nearest = Math.min(...distances);
      // En un equipo lento, la pausa puede llegar a mitad de camino: solo cuenta
      // si hay una captura centrada, que es donde siempre acaba el desplazamiento.
      if (nearest < 2) setIndex(distances.indexOf(nearest));
    }, 120);
  }

  return (
    <div className="@container min-w-0 rounded-lg bg-background pt-5 pb-3">
      {/* A los lados asoman las capturas vecinas: se ve que hay más. */}
      <ul
        ref={track}
        className="relative flex snap-x snap-mandatory [scrollbar-width:none] gap-4 overflow-x-auto overscroll-x-contain px-[calc((100cqw-var(--slide))/2)] [--slide:min(240px,74cqw)] focus-visible:rounded-lg focus-visible:-outline-offset-2 motion-safe:scroll-smooth [&::-webkit-scrollbar]:hidden"
        aria-label={gallery.label}
        tabIndex={0}
        onScroll={onScroll}
      >
        {screenshots.map((screenshot) => (
          <li
            key={screenshot.src}
            className="flex-[0_0_var(--slide)] snap-center"
          >
            <Image
              className="w-full rounded-xl"
              src={screenshot.src}
              alt={screenshot.alt}
              width={1080}
              height={1920}
              sizes="240px"
            />
          </li>
        ))}
      </ul>
      <div className="mt-3 flex items-center justify-center gap-3">
        <Button
          type="button"
          variant="control"
          size="icon"
          aria-label={gallery.previous}
          aria-disabled={index === 0}
          onClick={() => goTo(index - 1)}
        >
          <Chevron direction="left" />
        </Button>
        <p
          className="min-w-[5em] text-center text-md text-muted-foreground tabular-nums"
          aria-live="polite"
        >
          {index + 1} {gallery.of} {screenshots.length}
        </p>
        <Button
          type="button"
          variant="control"
          size="icon"
          aria-label={gallery.next}
          aria-disabled={index === last}
          onClick={() => goTo(index + 1)}
        >
          <Chevron direction="right" />
        </Button>
      </div>
    </div>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={direction === "left" ? "M12 4l-6 6 6 6" : "M8 4l6 6-6 6"} />
    </svg>
  );
}
