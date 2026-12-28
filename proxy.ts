import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, locales } from "@/i18n/config";
import { isKobanPrivacyPath } from "@/i18n/routes";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasLocale || isKobanPrivacyPath(pathname)) return;

  const url = request.nextUrl.clone();
  const [, first = "", ...rest] = pathname.split("/");
  const lowered = first.toLowerCase();
  if (locales.some((locale) => locale === lowered)) {
    url.pathname = ["", lowered, ...rest].join("/");
    return NextResponse.redirect(url, 308);
  }

  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next|.*\\..*).*)"],
};
