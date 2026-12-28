import type { MetadataRoute } from "next";
import { locales, type Locale } from "@/i18n/config";
import { kobanPrivacyPaths } from "@/i18n/routes";
import { siteUrl } from "@/lib/site";

function localizedEntries(
  pathFor: (locale: Locale) => string,
): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    locales.map((locale) => [locale, siteUrl + pathFor(locale)]),
  );
  return locales.map((locale) => ({
    url: siteUrl + pathFor(locale),
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...localizedEntries((locale) => `/${locale}`),
    ...localizedEntries((locale) => kobanPrivacyPaths[locale]),
  ];
}
