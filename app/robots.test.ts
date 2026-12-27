import { describe, expect, it } from "vitest";
import robots from "./robots";

describe("robots", () => {
  it("permite todo y apunta al sitemap", () => {
    const result = robots();
    expect(result.rules).toContainEqual({ userAgent: "*", allow: "/" });
    expect(result.sitemap).toBe("https://sandincarral.es/sitemap.xml");
  });
});
