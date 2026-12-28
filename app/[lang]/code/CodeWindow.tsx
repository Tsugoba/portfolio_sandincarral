import type { ReactNode } from "react";

export function CodeWindow({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <figure className="overflow-hidden rounded-xl border bg-card">
      <figcaption className="border-b px-4.5 py-2.5 font-mono text-xs text-muted-foreground">
        {title}
      </figcaption>
      {children}
    </figure>
  );
}
