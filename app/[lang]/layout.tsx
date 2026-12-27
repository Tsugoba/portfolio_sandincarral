import type { Metadata } from "next";
import { locales, type Locale } from "@/i18n/config";
import "../globals.css";

const titulos: Record<Locale, string> = {
  es: "Gustavo Sandin Carral · Desarrollador Frontend",
  en: "Gustavo Sandin Carral · Frontend Developer",
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return {
    title: titulos[lang as Locale],
    alternates: { languages: { es: "/es", en: "/en" } },
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  return (
    <html lang={lang}>
      <body>{children}</body>
    </html>
  );
}
