import { isLocale, type Locale } from "./config";

export function pathInLocale(pathname: string, target: Locale): string {
  const [, first = "", ...rest] = pathname.split("/");
  const segments = isLocale(first) ? rest : [first, ...rest];
  const suffix = segments.filter(Boolean).join("/");
  return suffix ? `/${target}/${suffix}` : `/${target}`;
}
