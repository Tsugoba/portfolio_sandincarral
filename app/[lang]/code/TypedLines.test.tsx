import { act, render } from "@testing-library/react";
import { vi } from "vitest";
import { TypedLines, type CodeLine } from "./TypedLines";

const lines: CodeLine[] = [
  [{ text: "const", kind: "keyword" }, { text: " a = 1;" }],
  [{ text: "// listo", kind: "comment" }],
];
const fullText = "const a = 1;\n// listo";

let enterView: () => void;
let reducedMotion = false;

beforeEach(() => {
  vi.useFakeTimers();
  reducedMotion = false;
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback: IntersectionObserverCallback) {
        enterView = () =>
          callback(
            [{ isIntersecting: true } as IntersectionObserverEntry],
            this as unknown as IntersectionObserver,
          );
      }
      observe() {}
      disconnect() {}
    },
  );
});

// El script de <head> pone html.motion salvo con «reducir movimiento».
function setMotion() {
  document.documentElement.classList.toggle("motion", !reducedMotion);
}

afterEach(() => {
  document.documentElement.classList.remove("motion");
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

// Texto ya escrito: el pendiente ocupa su sitio pero no se ve.
const visible = (container: HTMLElement) => {
  const copy = container.querySelector("pre")!.cloneNode(true) as HTMLElement;
  copy.querySelectorAll("[data-pending]").forEach((el) => el.remove());
  return copy.textContent!.replace(/\n+$/, "");
};
const forReaders = (container: HTMLElement) =>
  container.querySelector("[data-full-text]")!.textContent;

test("antes de entrar en pantalla no se ve nada escrito, pero el texto completo está para lectores", () => {
  setMotion();
  const { container } = render(<TypedLines lines={lines} />);
  expect(visible(container)).toBe("");
  expect(forReaders(container)).toBe(fullText);
  expect(container.querySelector("pre")).toHaveAttribute("aria-hidden", "true");
});

test("al entrar en pantalla se escribe hasta el final", () => {
  setMotion();
  const { container } = render(<TypedLines lines={lines} duration={500} />);
  act(() => enterView());
  act(() => vi.advanceTimersByTime(250));
  const half = visible(container).length;
  expect(half).toBeGreaterThan(0);
  expect(half).toBeLessThan(fullText.length);
  act(() => vi.advanceTimersByTime(400));
  expect(visible(container)).toBe(fullText);
});

test("con reducir movimiento aparece completo sin esperar", () => {
  reducedMotion = true;
  setMotion();
  const { container } = render(<TypedLines lines={lines} />);
  expect(visible(container)).toBe(fullText);
});

test("no vuelve a escribirse si entra otra vez en pantalla", () => {
  setMotion();
  const { container } = render(<TypedLines lines={lines} duration={300} />);
  act(() => enterView());
  act(() => vi.advanceTimersByTime(400));
  act(() => enterView());
  act(() => vi.advanceTimersByTime(16));
  expect(visible(container)).toBe(fullText);
});
