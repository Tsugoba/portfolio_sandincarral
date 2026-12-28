import type { RoadmapStatus, RoadmapStep } from "@/content";

// Tarjeta de cada fase en pantallas anchas; en móvil no hay tarjeta.
const cardClasses: Record<RoadmapStatus, string> = {
  done: "sm:border-t-primary sm:bg-background",
  "in-progress": "sm:border-t-primary sm:bg-accent",
  next: "text-muted-foreground sm:bg-background",
};

// Punto de la línea de tiempo: lleno (hecha), con halo (en curso) o hueco (próxima).
const dotClasses: Record<RoadmapStatus, string> = {
  done: "border-primary bg-primary",
  "in-progress":
    "border-primary bg-[radial-gradient(var(--primary)_3px,var(--card)_4px)] ring-4 ring-accent",
  next: "border-muted-foreground bg-card",
};

// Trazo hasta la fase siguiente. La fase en curso va por la mitad, como la barra.
const railClasses: Record<RoadmapStatus, string> = {
  done: "bg-primary",
  "in-progress": "bg-[linear-gradient(var(--primary)_50%,var(--border)_50%)]",
  next: "bg-border",
};

/** Fases: cuatro tarjetas en fila o, en móvil, una línea de tiempo vertical. */
export function RoadmapSteps({
  label,
  steps,
}: {
  label: string;
  steps: RoadmapStep[];
}) {
  return (
    <ol className="grid sm:grid-cols-4 sm:gap-3" aria-label={label}>
      {steps.map((step, i) => (
        <li
          key={step.name}
          className={`relative grid content-start gap-0.5 max-sm:pb-6 max-sm:pl-8 max-sm:last:pb-0 sm:rounded-md sm:border-t-3 sm:px-4 sm:py-3.5 sm:text-md ${cardClasses[step.status]}`}
        >
          {i < steps.length - 1 ? (
            <span
              className={`absolute top-3.25 -bottom-3.25 left-1.75 w-0.5 sm:hidden ${railClasses[step.status]}`}
              aria-hidden="true"
            />
          ) : null}
          <span
            className={`absolute top-1.25 left-0 z-1 size-4 rounded-full border-2 sm:hidden ${dotClasses[step.status]}`}
            aria-hidden="true"
          />
          <span className="font-semibold max-sm:text-base">{step.name}</span>
          <span
            className={`text-xs ${
              step.status === "in-progress"
                ? "font-semibold text-primary"
                : "text-muted-foreground"
            }`}
          >
            {step.statusText}
          </span>
        </li>
      ))}
    </ol>
  );
}
