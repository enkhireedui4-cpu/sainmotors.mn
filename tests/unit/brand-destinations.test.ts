import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { BrandLink } from "@/components/BrandLink";
import sitemap from "@/app/sitemap";
import { getBrands, getInternalBrands } from "@/content";
import { brandCatalogueModels, catalogModels, catalogModelHref } from "@/content/brochures";
import { longwindOffRoad } from "@/content/longwind-2026";
import { models212 } from "@/content/terrain-212";
import { brandHref } from "@/lib/routes";

describe("brand destinations", () => {
  it("keeps eleven choices while exposing Jetour, Chery, BYD, RELY and Hongqi destinations", () => {
    expect(getBrands()).toHaveLength(11);
    expect(getInternalBrands()).toHaveLength(9);
    expect(getInternalBrands().map(b => b.slug)).not.toContain("jetour");
    expect(getInternalBrands().map(b => b.slug)).not.toContain("chery");
    for (const locale of ["mn", "en"] as const) {
      expect(brandHref(locale, "jetour")).toBe("https://jetour.mn/");
      expect(brandHref(locale, "chery")).toBe("https://chery.mn/");
      expect(brandHref(locale, "rely")).toBe(`/${locale}/brands/rely/`);
      expect(brandHref(locale, "byd")).toBe(`/${locale}/brands/byd/`);
      expect(brandHref(locale, "hongqi")).toBe(`/${locale}/brands/hongqi/`);
      for (const slug of ["soueast", "riddara", "aito", "212", "bestune", "maxus"]) {
        expect(brandHref(locale, slug)).toBe(`/${locale}/brands/${slug}/`);
      }
      expect(brandHref(locale, "unknown")).toBeUndefined();
    }
  });

  it("retains only listing and shared contact data for the two external brands", () => {
    const external = getBrands().filter(b => ["jetour", "chery"].includes(b.slug));
    expect(external).toHaveLength(2);
    for (const brand of external) {
      expect(brand.kind).toBe("external");
      for (const field of ["summary", "statement", "teaser", "headline", "models", "gallery", "since", "accent", "photo", "cardCopy"]) {
        expect(brand, `${brand.slug}.${field}`).not.toHaveProperty(field);
      }
    }
  });
});


describe("brand navigation availability", () => {
  it("keeps the ten key Longwind specifications in display order for both trims", () => {
    const standard = models212["212-standard"]?.specs;
    expect(standard?.map(spec => [spec.label.en, spec.value])).toEqual([
      ["Engine", "2.0T"], ["Power", "252 hp"], ["Torque", "410 N·m"],
      ["Wading depth", "910 mm"], ["Approach / departure", "43° / 39°"], ["Ground clearance", "256 mm"],
      ["Transmission", "8AT"], ["Drivetrain", "Part-time 4WD"], ["Tyres", "285/70 R17 LT"],
      ["Length × width × height", "4749 × 1945 × 1999 mm"],
    ]);
    expect(models212["212-full"]?.specs).toEqual(standard);
  });

  it("shows the twelve Longwind studio photos and the localized off-road diagram for both trims", () => {
    const standard = models212["212-standard"];
    const full = models212["212-full"];
    expect(standard?.gallery?.map(photo => photo.src)).toEqual(
      Array.from({ length: 12 }, (_, index) => `/212-models/longwind-gallery-${String(index + 1).padStart(2, "0")}.webp`),
    );
    expect(full?.gallery).toEqual(standard?.gallery);
    expect(longwindOffRoad.image.src).toBe("/212-models/longwind-2026-geometry-mn.webp");
  });

  it("keeps the logo accessible and opens the brand landing page", () => {
    const html = renderToStaticMarkup(createElement(BrandLink, {
      locale: "en", slug: "soueast", className: "brand-logo", title: "SOUEAST", tabIndex: 0,
    }, "SOUEAST"));
    expect(html).toMatch(/<a tabindex="0" class="brand-logo" title="SOUEAST" href="\/en\/brands\/soueast\/?">SOUEAST<\/a>/);
  });

  it("renders eleven links to brand landing pages in both languages", () => {
    for (const locale of ["mn", "en"] as const) {
      const html = renderToStaticMarkup(createElement("ul", null, getBrands().map(brand => createElement("li", { key: brand.slug }, createElement(BrandLink, { locale, slug: brand.slug }, brand.name)))));
      expect(html.match(/<li>/g)).toHaveLength(11);
      expect(html.match(/ href=/g)).toHaveLength(11);
      for (const slug of ["212", "aito", "bestune", "maxus", "riddara", "soueast"]) {
        expect(html).toMatch(new RegExp(`href="/${locale}/brands/${slug}/?"`));
      }
      expect(html).toContain('href="https://jetour.mn/"');
      expect(html).toContain('href="https://chery.mn/"');
      expect(html).toMatch(new RegExp(`href="/${locale}/brands/rely/?"`));
      expect(html).toMatch(new RegExp(`href="/${locale}/brands/byd/?"`));
    }
  });

  it("lists ready internal brand catalogues and keeps external and forthcoming brands out", () => {
    const ready = ["212", "aito", "bestune", "maxus", "riddara", "soueast"];
    expect(ready.map(slug => brandCatalogueModels(slug).length)).toEqual([6, 3, 5, 5, 3, 3]);
    for (const slug of ["jetour", "chery", "hongqi", "unknown"]) expect(brandCatalogueModels(slug)).toEqual([]);
    const urls = sitemap().map(entry => entry.url).filter(url => url.includes("/brands/") && !url.endsWith("/brands/"));
    const paths = [
      "byd", "byd/atto-3", "byd/sealion-6", "byd/shark-6", "byd/ti-7", "rely", "hongqi", ...ready,
      "bestune/t77", "bestune/t90", "bestune/t99", "bestune/b70", "bestune/nat", "aito/5", "aito/7", "aito/9",
      "soueast/s06", "soueast/s07", "soueast/s08",
      "riddara/rd6-2wd", "riddara/rd6-4wd", "riddara/rd6-econ",
      "212/longwind", "212/adventurer", "212/t01-diesel", "212/pickup-diesel", "212/highland",
    ];
    expect(urls.map(url => new URL(url).pathname).sort()).toEqual(
      ["en", "mn"].flatMap(locale => paths.map(path => `/${locale}/brands/${path}/`)).sort(),
    );
    // The dedicated profiles and catalogue summaries have separate routes.
    for (const id of ["soueast-s06", "maxus-s80", "212-highland"]) {
      expect(catalogModelHref("mn", catalogModels.find(model => model.id === id)!)).toBeUndefined();
    }
    const t77 = catalogModels.find(model => model.id === "bestune-t77")!;
    expect(catalogModelHref("mn", t77)).toBe("/mn/brands/bestune/t77/");
    const b70 = catalogModels.find(model => model.id === "bestune-b70")!;
    expect(catalogModelHref("mn", b70)).toBe("/mn/brands/bestune/b70/");
    expect(catalogModelHref("en", b70)).toBe("/en/brands/bestune/b70/");
    const nat = catalogModels.find(model => model.id === "bestune-nat")!;
    expect(catalogModelHref("mn", nat)).toBe("/mn/brands/bestune/nat/");
    expect(catalogModelHref("en", nat)).toBe("/en/brands/bestune/nat/");
    const aito5 = catalogModels.find(model => model.id === "aito-m5")!;
    expect(catalogModelHref("mn", aito5)).toBe("/mn/brands/aito/5/");
    expect(catalogModelHref("en", aito5)).toBe("/en/brands/aito/5/");
    const aito7 = catalogModels.find(model => model.id === "aito-m7")!;
    expect(catalogModelHref("mn", aito7)).toBe("/mn/brands/aito/7/");
    expect(catalogModelHref("en", aito7)).toBe("/en/brands/aito/7/");
    expect(sitemap().some(entry => entry.url.includes("/brochures/models/aito-m7"))).toBe(false);
    const aito9 = catalogModels.find(model => model.id === "aito-m9")!;
    expect(catalogModelHref("mn", aito9)).toBe("/mn/brands/aito/9/");
    expect(catalogModelHref("en", aito9)).toBe("/en/brands/aito/9/");
    expect(sitemap().some(entry => entry.url.includes("/brochures/models/aito-m9"))).toBe(false);
    expect(sitemap().some(entry => entry.url.includes("/brochures/models/bestune-"))).toBe(false);
  });
});
