"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import type { NavContent } from "@/content";
import type { Locale } from "@/i18n/config";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";

export function Header({ locale, nav }: { locale: Locale; nav: NavContent }) {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const sections = [
    { id: "proyectos", label: nav.projects },
    { id: "experiencia", label: nav.experience },
    { id: "como-trabajo", label: nav.howIWork },
    { id: "contacto", label: nav.contact },
  ];

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        burger.current?.focus();
      }
    };
    // pointerdown y no click: Safari en iOS no siempre emite click al tocar texto.
    const onPointerDown = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <header
      ref={header}
      className={`sticky top-0 z-10 border-b bg-background/88 backdrop-blur-[10px] ${
        // Con el menú abierto, cabecera y menú son un solo bloque opaco.
        open ? "max-lg:bg-background" : ""
      }`}
    >
      <div className="mx-auto flex min-h-18 max-w-page items-center gap-x-6 gap-y-3 px-gutter">
        <a
          className="mr-auto inline-flex items-center gap-3 font-bold whitespace-nowrap"
          href={`/${locale}`}
        >
          <span
            className="inline-grid size-9 place-items-center rounded-md bg-primary text-[0.9rem] text-primary-foreground"
            aria-hidden="true"
          >
            GS
          </span>
          <span className="max-xs:sr-only">Gustavo Sandin Carral</span>
        </a>
        <Button
          ref={burger}
          type="button"
          variant="control"
          size="icon"
          className="lg:hidden"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={nav.openMenu}
          onClick={() => setOpen((value) => !value)}
        >
          <BurgerIcon open={open} />
        </Button>
        <div
          id="site-menu"
          className={`flex items-center gap-6 max-lg:absolute max-lg:inset-x-0 max-lg:top-full max-lg:flex-col max-lg:items-stretch max-lg:gap-4 max-lg:border-b max-lg:bg-background max-lg:px-gutter max-lg:pb-6 ${
            open ? "" : "max-lg:hidden"
          }`}
        >
          <nav
            className="flex gap-5 text-[0.95rem] text-muted-foreground max-lg:flex-col max-lg:gap-0 max-lg:text-lg max-lg:text-foreground"
            aria-label={nav.sections}
          >
            {sections.map((section) => (
              <a
                key={section.id}
                className="inline-flex min-h-11 items-center whitespace-nowrap hover:text-foreground max-lg:min-h-12 max-lg:border-b"
                href={`/${locale}#${section.id}`}
                onClick={() => setOpen(false)}
              >
                {section.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2.5">
            <LanguageSwitcher current={locale} label={nav.language} />
            <ThemeToggle
              labels={{ toLight: nav.themeToLight, toDark: nav.themeToDark }}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

// Tres líneas que se convierten en una X al abrir.
function BurgerIcon({ open }: { open: boolean }) {
  const line =
    "absolute left-0 h-0.5 w-full rounded-[1px] bg-current motion-safe:transition-[rotate,top] motion-safe:duration-200";
  return (
    <span className="relative block h-3.5 w-4.5" aria-hidden="true">
      <span className={`${line} ${open ? "top-1.5 rotate-45" : "top-0"}`} />
      <span className={`${line} top-1.5 ${open ? "invisible" : ""}`} />
      <span className={`${line} ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
    </span>
  );
}
