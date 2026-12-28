"use client";

import { useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";

type Theme = "dark" | "light";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

function currentTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function ThemeToggle({
  labels,
}: {
  labels: { toLight: string; toDark: string };
}) {
  const theme = useSyncExternalStore(
    subscribe,
    currentTheme,
    () => "dark" as Theme,
  );
  const next: Theme = theme === "dark" ? "light" : "dark";

  function toggle() {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Sin almacenamiento disponible: el cambio dura hasta recargar.
    }
  }

  return (
    <Button type="button" variant="control" size="sm" onClick={toggle}>
      {theme === "dark" ? labels.toLight : labels.toDark}
    </Button>
  );
}
