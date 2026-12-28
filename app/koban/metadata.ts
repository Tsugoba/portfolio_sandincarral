import type { Metadata } from "next";
import { defaultLocale, type Locale } from "@/i18n/config";
import { kobanPrivacyPaths } from "@/i18n/routes";
import { ogLocale, siteName, siteUrl } from "@/lib/site";

export function privacyMetadata(
  locale: Locale,
  title: string,
  description: string,
): Metadata {
  const path = kobanPrivacyPaths[locale];
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: {
      canonical: path,
      languages: {
        ...kobanPrivacyPaths,
        "x-default": kobanPrivacyPaths[defaultLocale],
      },
    },
    openGraph: {
      type: "website",
      url: path,
      siteName,
      locale: ogLocale[locale],
      title,
      description,
    },
  };
}
