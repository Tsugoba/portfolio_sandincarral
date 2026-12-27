"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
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
  const router = useRouter();
  return (
    <nav className={styles.switcher} aria-label={label}>
      {locales.map((locale) => (
        <Link
          key={locale}
          href={pathInLocale(pathname, locale)}
          hrefLang={locale}
          lang={locale}
          aria-current={locale === current ? "page" : undefined}
          onClick={(event) => {
            // El ancla (#experiencia…) no llega a usePathname y Next la cambia
            // sin evento hashchange: se lee al pulsar para no sacarte de la sección.
            const { hash } = window.location;
            const opensElsewhere =
              event.metaKey ||
              event.ctrlKey ||
              event.shiftKey ||
              event.altKey ||
              event.button !== 0;
            if (!hash || opensElsewhere) return;
            event.preventDefault();
            router.push(pathInLocale(pathname, locale) + hash);
          }}
        >
          {locale.toUpperCase()}
        </Link>
      ))}
    </nav>
  );
}
