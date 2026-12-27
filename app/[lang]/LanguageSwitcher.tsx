"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";
import { pathInLocale } from "@/i18n/routes";
import styles from "./LanguageSwitcher.module.css";

export function LanguageSwitcher({
  current,
  label,
}: {
  current: Locale;
  label: string;
}) {
  const pathname = usePathname();
  return (
    <nav className={styles.switcher} aria-label={label}>
      {locales.map((locale) => (
        <Link
          key={locale}
          href={pathInLocale(pathname, locale)}
          hrefLang={locale}
          lang={locale}
          aria-current={locale === current ? "page" : undefined}
        >
          {locale.toUpperCase()}
        </Link>
      ))}
    </nav>
  );
}
