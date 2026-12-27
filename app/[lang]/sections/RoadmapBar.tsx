"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import styles from "./FeaturedProject.module.css";

const noSubscription = () => () => {};

function canAnimate() {
  return (
    typeof window.matchMedia === "function" &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    typeof IntersectionObserver !== "undefined"
  );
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

  const width = animate && !inView ? 0 : percent;
  return (
    <div
      ref={ref}
      className={styles.bar}
      role="progressbar"
      aria-label={name}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(percent)}
      aria-valuetext={label}
    >
      <div className={styles.barFill} style={{ width: `${width}%` }} />
    </div>
  );
}
