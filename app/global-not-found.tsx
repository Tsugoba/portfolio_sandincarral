import type { Metadata } from "next";
import Link from "next/link";
import { getContent } from "@/content";
import { defaultLocale, locales } from "@/i18n/config";
import { themeScript } from "./theme-script";
import "./globals.css";

export const metadata: Metadata = {
  title: getContent(defaultLocale).notFound.title,
  robots: { index: false },
};

const titles = Object.fromEntries(
  locales.map((locale) => [locale, getContent(locale).notFound.title]),
);

// La página es estática y no conoce la ruta pedida, así que lleva un bloque por
// idioma. Este script elige el idioma por la URL antes de pintar y oculta el resto.
// Sin JavaScript se ven todos los bloques, que es un plan B aceptable.
const chooseLocale = `(function () {
  var titles = ${JSON.stringify(titles)};
  var locale = location.pathname.split("/")[1];
  if (!titles[locale]) locale = ${JSON.stringify(defaultLocale)};
  var html = document.documentElement;
  html.lang = locale;
  html.setAttribute("data-locale", locale);
  document.title = titles[locale];
})();`;

const hideOtherLocales = locales
  .map(
    (locale) =>
      `html[data-locale="${locale}"] [data-locale-block]:not([data-locale-block="${locale}"]) { display: none; }`,
  )
  .join("\n");

export default function GlobalNotFound() {
  return (
    <html lang={defaultLocale}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: chooseLocale }} />
        <style>{hideOtherLocales}</style>
      </head>
      <body>
        <main className="mx-auto max-w-page px-gutter py-[clamp(48px,10vw,120px)]">
          {locales.map((locale) => {
            const text = getContent(locale).notFound;
            return (
              <section key={locale} lang={locale} data-locale-block={locale}>
                <h1 className="my-[0.67em] text-[2.125rem] font-bold">
                  {text.title}
                </h1>
                <p className="my-[1em]">
                  <Link className="underline" href={`/${locale}`}>
                    {text.backHome}
                  </Link>
                </p>
              </section>
            );
          })}
        </main>
      </body>
    </html>
  );
}
