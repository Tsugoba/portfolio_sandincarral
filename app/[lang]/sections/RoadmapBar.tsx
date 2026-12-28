"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Progress } from "@/components/ui/progress";

const noSubscription = () => () => {};

function canAnimate() {
  return document.documentElement.classList.contains("motion");
}

// Barra de la hoja de ruta: se rellena hasta la fase actual al entrar en pantalla.
export function RoadmapBar({
  percent,
  name,
  label,
}: {
  percent: number;
  name: string;
  label: string;
}) {
  const animate = useSyncExternalStore(noSubscription, canAnimate, () => false);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!animate || inView) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          setInView(true);
        }
      },
      { threshold: 0.6 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [animate, inView]);

  return (
    <Progress
      ref={ref}
      className="mb-4 max-sm:hidden"
      aria-label={name}
      value={Math.round(percent)}
      fill={animate && !inView ? 0 : percent}
      getValueLabel={() => label}
    />
  );
}
