import type { NavContent } from "@/content";
import type { Locale } from "@/i18n/config";
import styles from "./Header.module.css";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";

export function Header({ locale, nav }: { locale: Locale; nav: NavContent }) {
  const sections = [
    { id: "proyectos", label: nav.projects },
    { id: "experiencia", label: nav.experience },
    { id: "como-trabajo", label: nav.howIWork },
    { id: "contacto", label: nav.contact },
  ];
  return (
    <header className={styles.header}>
      <a className={styles.brand} href={`/${locale}`}>
        <span className={styles.monogram} aria-hidden="true">
          GS
        </span>
        <span className={styles.brandName}>Gustavo Sandin Carral</span>
      </a>
      <nav className={styles.sections} aria-label={nav.sections}>
        {sections.map((section) => (
          <a key={section.id} href={`/${locale}#${section.id}`}>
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
    </header>
  );
}
