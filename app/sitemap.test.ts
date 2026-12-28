import { describe, expect, it } from "vitest";
import sitemap from "./sitemap";

describe("sitemap", () => {
  it("incluye una entrada por idioma con sus alternativas", () => {
    const languages = {
      es: "https://sandincarral.es/es",
      en: "https://sandincarral.es/en",
    };
    const privacy = {
      es: "https://sandincarral.es/koban/privacidad",
      en: "https://sandincarral.es/koban/privacy",
    };
    expect(sitemap()).toEqual([
      { url: "https://sandincarral.es/es", alternates: { languages } },
      { url: "https://sandincarral.es/en", alternates: { languages } },
      { url: privacy.es, alternates: { languages: privacy } },
      { url: privacy.en, alternates: { languages: privacy } },
    ]);
  });
});
