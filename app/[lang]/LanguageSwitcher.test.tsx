import { render, screen } from "@testing-library/react";
import { vi } from "vitest";
import { LanguageSwitcher } from "./LanguageSwitcher";

vi.mock("next/navigation", () => ({
  usePathname: () => "/es/proyectos",
  useRouter: () => ({ push: vi.fn() }),
}));

test("enlaza a la misma página en el otro idioma", () => {
  render(<LanguageSwitcher current="es" label="Idioma" />);
  expect(screen.getByRole("link", { name: "EN" })).toHaveAttribute(
    "href",
    "/en/proyectos",
  );
});

test("marca el idioma actual", () => {
  render(<LanguageSwitcher current="es" label="Idioma" />);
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
