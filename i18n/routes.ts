import { isLocale, type Locale } from "./config";

/** Política de privacidad de Koban: URL propias, sin prefijo de idioma. */
export const kobanPrivacyPaths: Record<Locale, string> = {
  es: "/koban/privacidad",
  en: "/koban/privacy",
};

export function isKobanPrivacyPath(pathname: string): boolean {
  return Object.values(kobanPrivacyPaths).includes(pathname);
}

export function pathInLocale(pathname: string, target: Locale): string {
  if (isKobanPrivacyPath(pathname)) return kobanPrivacyPaths[target];
  const [, first = "", ...rest] = pathname.split("/");
  const segments = isLocale(first) ? rest : [first, ...rest];
  const suffix = segments.filter(Boolean).join("/");
  return suffix ? `/${target}/${suffix}` : `/${target}`;
}
