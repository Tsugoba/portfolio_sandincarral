import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";

export function CodeWindow({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <Card asChild className="overflow-hidden">
      <figure>
        <figcaption className="border-b px-4.5 py-2.5 font-mono text-xs text-muted-foreground">
          {title}
        </figcaption>
        {children}
      </figure>
    </Card>
  );
}
