import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent } from "@/content";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { themeScript } from "../theme-script";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";
import "../globals.css";

async function localeFrom(params: Promise<{ lang: string }>): Promise<Locale> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return lang;
}

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { meta } = getContent(await localeFrom(params));
  return {
    title: meta.title,
    description: meta.description,
    alternates: { languages: { es: "/es", en: "/en" } },
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const lang = await localeFrom(params);
  const { nav } = getContent(lang);
  return (
    <html lang={lang} data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <header>
          <nav aria-label={nav.sections}>
            <a href={`/${lang}#proyectos`}>{nav.projects}</a>{" "}
            <a href={`/${lang}#experiencia`}>{nav.experience}</a>{" "}
            <a href={`/${lang}#como-trabajo`}>{nav.howIWork}</a>{" "}
            <a href={`/${lang}#contacto`}>{nav.contact}</a>
          </nav>
          <LanguageSwitcher current={lang} label={nav.language} />
          <ThemeToggle
            labels={{ toLight: nav.themeToLight, toDark: nav.themeToDark }}
          />
        </header>
        {children}
      </body>
    </html>
  );
}
