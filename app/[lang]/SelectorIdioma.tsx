"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";
import { rutaEnIdioma } from "@/i18n/rutas";

export function SelectorIdioma({
  actual,
  etiqueta,
}: {
  actual: Locale;
  etiqueta: string;
}) {
  const pathname = usePathname();
  return (
    <nav aria-label={etiqueta}>
      {locales.map((locale) => (
        <Link
          key={locale}
          href={rutaEnIdioma(pathname, locale)}
          hrefLang={locale}
          lang={locale}
          aria-current={locale === actual ? "page" : undefined}
        >
          {locale.toUpperCase()}
        </Link>
      ))}
    </nav>
  );
}
