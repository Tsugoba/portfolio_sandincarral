import { fireEvent, render, screen } from "@testing-library/react";
import { ThemeToggle } from "./ThemeToggle";

const labels = { toLight: "Modo claro", toDark: "Modo oscuro" };

beforeEach(() => {
  document.documentElement.dataset.theme = "dark";
  localStorage.clear();
});

test("con tema oscuro ofrece pasar a modo claro", () => {
  render(<ThemeToggle labels={labels} />);
  expect(
    screen.getByRole("button", { name: "Modo claro" }),
  ).toBeInTheDocument();
});

test("al pulsar cambia a claro y lo recuerda", async () => {
  render(<ThemeToggle labels={labels} />);
  fireEvent.click(screen.getByRole("button", { name: "Modo claro" }));
  expect(document.documentElement.dataset.theme).toBe("light");
  expect(localStorage.getItem("theme")).toBe("light");
  expect(
    await screen.findByRole("button", { name: "Modo oscuro" }),
  ).toBeInTheDocument();
});
