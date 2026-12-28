import type { ReactNode } from "react";

/** Sección de la portada: ancla, título y espaciado comunes. */
export function Section({
  id,
  titleId,
  title,
  children,
}: {
  id: string;
  titleId: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-22 py-14" aria-labelledby={titleId}>
      <h2
        id={titleId}
        className="mb-6 text-[clamp(1.625rem,3vw,2.125rem)] font-bold tracking-[-0.01em]"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}
