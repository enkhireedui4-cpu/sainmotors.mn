import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { brochureDocuments, catalogCard, catalogModels, hasCatalogModelPage } from "@/content/brochures";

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

describe("brochure indexing", () => {
  it("lists each published PDF once without language alternates or reader URLs", () => {
    const entries = sitemap();
    const documents = entries.filter(entry => entry.url.endsWith(".pdf"));
    expect(documents.map(entry => new URL(entry.url).pathname).sort()).toEqual(
      [...new Set(Object.values(brochureDocuments))].sort(),
    );
    expect(documents.every(entry => !entry.alternates)).toBe(true);
    expect(entries.some(entry => /\/(mn|en)\/brochures\/[^/]+\/$/.test(entry.url))).toBe(false);
  });
});
