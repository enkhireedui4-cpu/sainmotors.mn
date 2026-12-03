import { describe, expect, it } from "vitest";
import { catalogCard, catalogModels, hasCatalogModelPage } from "@/content/brochures";

describe("CHERY catalogue destinations", () => {
  it.each(["tiggo-4", "tiggo-7"])("links %s to the matching CHERY page and the Sain Motors reader", slug => {
    const model = catalogModels.find(entry => entry.id === "chery-" + slug)!;
    expect(hasCatalogModelPage(model)).toBe(false);
    expect(catalogCard("mn", model)).toMatchObject({
      href: "https://chery.mn/models/" + slug,
      brochureHref: "/mn/brochures/chery-" + slug + "/",
      action: "manufacturer",
    });
    expect(catalogCard("en", model)).toMatchObject({
      href: "https://chery.mn/en/models/" + slug,
      brochureHref: "/en/brochures/chery-" + slug + "/",
    });
  });
});
