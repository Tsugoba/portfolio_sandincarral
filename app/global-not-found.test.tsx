import { render, screen } from "@testing-library/react";
import { getContent } from "@/content";
import GlobalNotFound from "./global-not-found";

test("el 404 tiene un bloque por idioma con los textos de las traducciones", () => {
  render(<GlobalNotFound />);
  for (const locale of ["es", "en"] as const) {
    const text = getContent(locale).notFound;
    const heading = screen.getByRole("heading", { level: 1, name: text.title });
    expect(heading.closest("[data-locale-block]")).toHaveAttribute(
      "data-locale-block",
      locale,
    );
    expect(heading.closest("[data-locale-block]")).toHaveAttribute(
      "lang",
      locale,
    );
    expect(screen.getByRole("link", { name: text.backHome })).toHaveAttribute(
      "href",
      `/${locale}`,
    );
  }
});
