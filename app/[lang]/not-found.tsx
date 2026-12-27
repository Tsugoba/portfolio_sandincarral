import Link from "next/link";
import { lang } from "next/root-params";
import { defaultLocale, isLocale, type Locale } from "@/i18n/config";

const textos: Record<Locale, { titulo: string; volver: string }> = {
  es: { titulo: "Página no encontrada", volver: "Volver al inicio" },
  en: { titulo: "Page not found", volver: "Back to home" },
};

export default async function NotFound() {
  const actual = await lang();
  const idioma: Locale = isLocale(actual) ? actual : defaultLocale;
  const t = textos[idioma];
  return (
    <main>
      <h1>{t.titulo}</h1>
      <Link href={`/${idioma}`}>{t.volver}</Link>
    </main>
  );
}
