"use client";

import { useSyncExternalStore } from "react";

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
    <button
      type="button"
      className="min-h-11 rounded-md border bg-card px-3.5 text-sm whitespace-nowrap"
      onClick={toggle}
    >
      {theme === "dark" ? labels.toLight : labels.toDark}
    </button>
  );
}
