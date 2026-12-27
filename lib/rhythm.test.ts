import { matchesRhythm, SECRET_RHYTHM } from "./rhythm";

// Ritmo secreto: tan · tan · tan · ta-tan (largo, largo, largo, corto).
const at = (...intervals: number[]) =>
  intervals.reduce<number[]>(
    (times, gap) => [...times, times[times.length - 1] + gap],
    [0],
  );

test("reconoce el ritmo a velocidad normal", () => {
  expect(matchesRhythm(at(500, 500, 500, 220), SECRET_RHYTHM)).toBe(true);
});

test("reconoce el ritmo más lento o más rápido", () => {
  expect(matchesRhythm(at(700, 650, 720, 300), SECRET_RHYTHM)).toBe(true);
  expect(matchesRhythm(at(320, 300, 330, 140), SECRET_RHYTHM)).toBe(true);
});

test("tolera pequeñas imprecisiones", () => {
  expect(matchesRhythm(at(480, 560, 470, 250), SECRET_RHYTHM)).toBe(true);
});

test("no se activa con toques regulares", () => {
  expect(matchesRhythm(at(400, 400, 400, 400), SECRET_RHYTHM)).toBe(false);
});

test("no se activa con el ritmo cambiado de orden", () => {
  expect(matchesRhythm(at(500, 220, 500, 500), SECRET_RHYTHM)).toBe(false);
  expect(matchesRhythm(at(500, 500, 220, 500), SECRET_RHYTHM)).toBe(false);
});

test("no se activa con pausas demasiado largas ni con pocos toques", () => {
  expect(matchesRhythm(at(2000, 2000, 2000, 900), SECRET_RHYTHM)).toBe(false);
  expect(matchesRhythm(at(500, 500, 500), SECRET_RHYTHM)).toBe(false);
});

test("usa solo los últimos toques", () => {
  expect(matchesRhythm(at(1000, 90, 500, 500, 500, 220), SECRET_RHYTHM)).toBe(
    true,
  );
});
