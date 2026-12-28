import type { ComponentProps } from "react";
import { cn } from "cn";
import { Slot } from "radix-ui";

/**
 * Card de shadcn/ui sin sombra ni relleno: cada tarjeta pone el suyo. Con
 * `asChild` conserva la etiqueta semántica del hijo (`<section>`, `<ol>`…).
 */
export function Card({
  className,
  asChild = false,
  ...props
}: ComponentProps<"div"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "div";
  return (
    <Comp
      data-slot="card"
      className={cn("rounded-xl border bg-card", className)}
      {...props}
    />
  );
}
