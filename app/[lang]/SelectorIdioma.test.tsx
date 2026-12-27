import { render, screen } from "@testing-library/react";
import { vi } from "vitest";
import { SelectorIdioma } from "./SelectorIdioma";

vi.mock("next/navigation", () => ({ usePathname: () => "/es/proyectos" }));

test("enlaza a la misma página en el otro idioma", () => {
  render(<SelectorIdioma actual="es" etiqueta="Idioma" />);
  expect(screen.getByRole("link", { name: "EN" })).toHaveAttribute(
    "href",
    "/en/proyectos",
  );
});

test("marca el idioma actual", () => {
  render(<SelectorIdioma actual="es" etiqueta="Idioma" />);
  expect(screen.getByRole("link", { name: "ES" })).toHaveAttribute(
    "aria-current",
    "page",
  );
  expect(screen.getByRole("link", { name: "EN" })).not.toHaveAttribute(
    "aria-current",
  );
  expect(
    screen.getByRole("navigation", { name: "Idioma" }),
  ).toBeInTheDocument();
});
