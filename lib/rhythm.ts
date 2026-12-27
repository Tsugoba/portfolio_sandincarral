export type Beat = "short" | "long";

/** Ritmo secreto del easter egg: tan · tan · ta-tan · tan. */
export const SECRET_RHYTHM: Beat[] = ["long", "long", "short", "long"];

const MIN_GAP_MS = 60;
const MAX_GAP_MS = 1200;
/** Un intervalo es corto si dura como mucho este porcentaje de los largos. */
const SHORT_RATIO = 0.65;

/**
 * Comprueba si los últimos toques siguen el ritmo, sea cual sea la velocidad:
 * compara cada intervalo con la media de los que deberían ser largos.
 */
export function matchesRhythm(times: number[], pattern: Beat[]): boolean {
  if (times.length < pattern.length + 1) return false;
  const last = times.slice(-(pattern.length + 1));
  const gaps = last.slice(1).map((time, i) => time - last[i]);
  if (gaps.some((gap) => gap < MIN_GAP_MS || gap > MAX_GAP_MS)) return false;

  const longs = gaps.filter((_, i) => pattern[i] === "long");
  const longAverage = longs.reduce((sum, gap) => sum + gap, 0) / longs.length;
  return gaps.every((gap, i) => {
    const ratio = gap / longAverage;
    return pattern[i] === "short"
      ? ratio <= SHORT_RATIO
      : ratio > SHORT_RATIO && ratio < 1.5;
  });
}
