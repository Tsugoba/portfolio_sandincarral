import type { Locale } from "@/i18n/config";
import { en } from "./en";
import { es } from "./es";
import type { Contenido } from "./tipos";

const contenidos: Record<Locale, Contenido> = { es, en };

export function getContenido(lang: Locale): Contenido {
  return contenidos[lang];
}

export type { Contenido } from "./tipos";
