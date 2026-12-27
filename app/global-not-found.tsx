import type { Metadata } from "next";
import Link from "next/link";
import { getContent } from "@/content";
import { defaultLocale, locales } from "@/i18n/config";
import "./globals.css";

export const metadata: Metadata = {
  title: locales.map((locale) => getContent(locale).notFound.title).join(" · "),
  robots: { index: false },
};

// Página 404 única para toda la web. Se sirve como HTML estático (no depende
// de JavaScript) y muestra todos los idiomas porque no conoce el de la ruta pedida.
export default function GlobalNotFound() {
  const [main, ...others] = [
    defaultLocale,
    ...locales.filter((locale) => locale !== defaultLocale),
  ];
  const mainText = getContent(main).notFound;
  return (
    <html lang={main}>
      <body>
        <main>
          <h1>{mainText.title}</h1>
          <p>
            <Link href={`/${main}`}>{mainText.backHome}</Link>
          </p>
          {others.map((locale) => {
            const text = getContent(locale).notFound;
            return (
              <div key={locale} lang={locale}>
                <p>{text.title}</p>
                <p>
                  <Link href={`/${locale}`}>{text.backHome}</Link>
                </p>
              </div>
            );
          })}
        </main>
      </body>
    </html>
  );
}
