import type { ReactNode } from "react";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/config";
import { Header } from "./[lang]/Header";
import { themeScript } from "./theme-script";
import "./globals.css";

/** Documento HTML común a los layouts raíz: tema, estilos y cabecera. */
export function SiteDocument({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  return (
    <html lang={locale} data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Header locale={locale} nav={getContent(locale).nav} />
        {children}
      </body>
    </html>
  );
}
