import type { Locale } from "@/i18n/config";
import { en } from "./en";
import { es } from "./es";
import type { Content } from "./types";

const content: Record<Locale, Content> = { es, en };

export function getContent(locale: Locale): Content {
  return content[locale];
}

export type * from "./types";
