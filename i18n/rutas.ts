import { isLocale, type Locale } from "./config";

export function rutaEnIdioma(pathname: string, destino: Locale): string {
  const [, primero = "", ...resto] = pathname.split("/");
  const segmentos = isLocale(primero) ? resto : [primero, ...resto];
  const sufijo = segmentos.filter(Boolean).join("/");
  return sufijo ? `/${destino}/${sufijo}` : `/${destino}`;
}
