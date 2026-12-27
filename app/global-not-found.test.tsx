import { render, screen } from "@testing-library/react";
import { getContent } from "@/content";
import GlobalNotFound from "./global-not-found";

test("el 404 usa los textos de las traducciones de cada idioma", () => {
  render(<GlobalNotFound />);
  const es = getContent("es").notFound;
  const en = getContent("en").notFound;
  expect(
    screen.getByRole("heading", { level: 1, name: es.title }),
  ).toBeInTheDocument();
  expect(screen.getByRole("link", { name: es.backHome })).toHaveAttribute(
    "href",
    "/es",
  );
  expect(screen.getByText(en.title).closest("[lang]")).toHaveAttribute(
    "lang",
    "en",
  );
  expect(screen.getByRole("link", { name: en.backHome })).toHaveAttribute(
    "href",
    "/en",
  );
});
