import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContenido } from "@/content";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { SelectorIdioma } from "./SelectorIdioma";
import "../globals.css";

async function idiomaDe(params: Promise<{ lang: string }>): Promise<Locale> {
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
  const { meta } = getContenido(await idiomaDe(params));
  return {
    title: meta.titulo,
    description: meta.descripcion,
    alternates: { languages: { es: "/es", en: "/en" } },
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const lang = await idiomaDe(params);
  const { nav } = getContenido(lang);
  return (
    <html lang={lang}>
      <body>
        <header>
          <nav aria-label={nav.secciones}>
            <a href={`/${lang}#proyectos`}>{nav.proyectos}</a>{" "}
            <a href={`/${lang}#experiencia`}>{nav.experiencia}</a>{" "}
            <a href={`/${lang}#como-trabajo`}>{nav.comoTrabajo}</a>{" "}
            <a href={`/${lang}#contacto`}>{nav.contacto}</a>
          </nav>
          <SelectorIdioma actual={lang} etiqueta={nav.cambiarIdioma} />
        </header>
        {children}
      </body>
    </html>
  );
}
