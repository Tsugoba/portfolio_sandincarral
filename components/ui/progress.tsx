"use client";

import type { ComponentProps } from "react";
import { cn } from "cn";
import { Progress as ProgressPrimitive } from "radix-ui";

/**
 * Progress de shadcn/ui. `fill` es el relleno dibujado, por si va por detrás del
 * valor real mientras se anima; los lectores de pantalla siempre leen `value`.
 */
export function Progress({
  className,
  value,
  fill = value ?? 0,
  ...props
}: ComponentProps<typeof ProgressPrimitive.Root> & { fill?: number }) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      className={cn("h-2 overflow-hidden rounded-sm bg-border", className)}
      value={value}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className="h-full rounded-sm bg-primary motion-safe:transition-[width] motion-safe:duration-800 motion-safe:ease-out"
        style={{ width: `${fill}%` }}
      />
    </ProgressPrimitive.Root>
  );
}
