import type { Metadata } from "next";
import { getContenido } from "@/content";
import { locales, type Locale } from "@/i18n/config";
import { SelectorIdioma } from "./SelectorIdioma";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { meta } = getContenido((await params).lang as Locale);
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
  const lang = (await params).lang as Locale;
  const { nav } = getContenido(lang);
  return (
    <html lang={lang}>
      <body>
        <header>
          <nav aria-label={nav.secciones}>
            <a href="#proyectos">{nav.proyectos}</a>{" "}
            <a href="#experiencia">{nav.experiencia}</a>{" "}
            <a href="#como-trabajo">{nav.comoTrabajo}</a>{" "}
            <a href="#contacto">{nav.contacto}</a>
          </nav>
          <SelectorIdioma actual={lang} etiqueta={nav.cambiarIdioma} />
        </header>
        {children}
      </body>
    </html>
  );
}
