"use client";

import { useEffect, useRef, useState } from "react";
import type { NavContent } from "@/content";
import type { Locale } from "@/i18n/config";
import styles from "./Header.module.css";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";

export function Header({ locale, nav }: { locale: Locale; nav: NavContent }) {
  const [open, setOpen] = useState(false);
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
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a className={styles.brand} href={`/${locale}`}>
          <span className={styles.monogram} aria-hidden="true">
            GS
          </span>
          <span className={styles.brandName}>Gustavo Sandin Carral</span>
        </a>
        <button
          ref={burger}
          type="button"
          className={styles.burger}
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={nav.openMenu}
          onClick={() => setOpen((value) => !value)}
        >
          <span className={styles.burgerLines} aria-hidden="true" />
        </button>
        <div
          id="site-menu"
          className={styles.menu}
          data-open={open ? "" : undefined}
        >
          <nav className={styles.sections} aria-label={nav.sections}>
            {sections.map((section) => (
              <a
                key={section.id}
                href={`/${locale}#${section.id}`}
                onClick={() => setOpen(false)}
              >
                {section.label}
              </a>
            ))}
          </nav>
          <div className={styles.tools}>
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
