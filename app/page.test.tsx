import { render, screen } from "@testing-library/react";
import Home from "./page";

test("muestra el nombre como encabezado principal", () => {
  render(<Home />);
  expect(
    screen.getByRole("heading", { level: 1, name: "Gustavo Sandin Carral" }),
  ).toBeInTheDocument();
});

test("muestra el rol", () => {
  render(<Home />);
  expect(
    screen.getByText("Desarrollador Frontend · React / Next.js"),
  ).toBeInTheDocument();
});
