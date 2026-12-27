import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent } from "@/content";
import { defaultLocale, isLocale, locales, type Locale } from "@/i18n/config";
import { ogLocale, siteName, siteUrl } from "@/lib/site";
import { themeScript } from "../theme-script";
import { Header } from "./Header";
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
  const lang = await localeFrom(params);
  const { meta } = getContent(lang);
  return {
    metadataBase: new URL(siteUrl),
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: `/${lang}`,
      languages: { es: "/es", en: "/en", "x-default": `/${defaultLocale}` },
    },
    openGraph: {
      type: "website",
      url: `/${lang}`,
      siteName,
      locale: ogLocale[lang],
      title: meta.title,
      description: meta.description,
    },
    twitter: { card: "summary_large_image" },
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
        <Header locale={lang} nav={nav} />
        {children}
      </body>
    </html>
  );
}
