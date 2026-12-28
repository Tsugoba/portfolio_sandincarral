import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Slot } from "radix-ui";

// Button de shadcn/ui con las variantes de esta web. El foco visible y la
// transición de color son globales (app/globals.css). Mínimo 44 px de alto.
const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-md font-semibold aria-disabled:cursor-default aria-disabled:border-border aria-disabled:text-muted-foreground aria-disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        outline: "border",
        accent:
          "border border-primary text-primary hover:bg-primary hover:text-primary-foreground",
        control: "border bg-card font-normal hover:border-primary",
      },
      size: {
        default: "min-h-11 px-4.5",
        sm: "min-h-11 px-3.5 text-sm whitespace-nowrap",
        lg: "min-h-12 px-5.5",
        icon: "size-11",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

/** Con `asChild`, el estilo se aplica al hijo: así un enlace sigue siendo `<a>`. */
export function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
