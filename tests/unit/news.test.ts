import { describe, expect, it } from "vitest";
import { getNewsArticles, newsCover, newsDate } from "@/lib/news";
import type { NewsArticle } from "@/content/types";
import sitemap from "@/app/sitemap";

describe("news catalogue", () => {
  it("keeps the festival report, withdraws the two removed reports and separates Word topics", () => {
    const articles = getNewsArticles();
    const ids = articles.map(article => article.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toContain("mega-test-drive-6");
    for (const edition of [7,8]) expect(ids).not.toContain(`mega-test-drive-${edition}`);
    expect(ids).toContain("byd-official-distributor-2025");
    expect(new Set(articles.map(article => article.category))).toEqual(new Set(["news","media","csr","guide"]));
    for (const article of articles) for (const locale of ["mn","en"] as const) {
      expect(article.title[locale].trim(), article.id).not.toBe("");
      const written = article.originals?.[locale]?.blocks.length
        || article.sections.some(section => section.body?.[locale].trim() || section.bullets?.[locale].length);
      expect(Boolean(written),article.id).toBe(true);
    }
  });

  it("lists the seven recent guides by publication time and includes their localized URLs in the sitemap", () => {
    const ids = [
      "pickup-lineup-guide",
      "byd-global-brand-story",
      "jetour-t1-t2-g700-212-buying-guide",
      "212-4x4-buying-guide",
      "ev-and-phev-guide",
      "chinese-car-brands-guide",
      "vehicle-purchase-checklist",
    ];
    const guides = getNewsArticles().slice(0, ids.length);
    expect(guides.map(article => article.id)).toEqual(ids);
    expect(guides.map(article => article.date?.value)).toEqual(["2026-12-22", "2026-12-22", "2026-11-23", "2026-11-06", "2026-11-02", "2026-11-02", "2026-10-30"]);
    const paths = sitemap().map(entry => new URL(entry.url).pathname);
    for (const id of ids) for (const locale of ["mn", "en"]) {
      expect(paths).toContain(`/${locale}/news/${id}/`);
    }
  });

  it("carries every guide in full in both languages", () => {
    for (const article of getNewsArticles().filter(item => item.category === "guide")) for (const locale of ["mn", "en"] as const) {
      const original = article.originals?.[locale];
      expect(original?.language, article.id).toBe(locale);
      expect(article.title[locale]).toBe(original!.title);
      const prose = original!.blocks.flatMap(block => "text" in block ? [block.text] : block.kind === "list" ? block.items : []).join(" ");
      expect(prose.length, `${article.id} ${locale}`).toBeGreaterThan(4000);
      if (locale === "en") expect(prose, article.id).not.toMatch(/[\u0400-\u04FF]/);
      for (const block of original!.blocks) if (block.kind === "photo") {
        expect(block.alt.trim(), block.key).not.toBe("");
        if (locale === "en") expect(block.alt, block.key).not.toMatch(/[\u0400-\u04FF]/);
      }
    }
  });

  it("shows the BYD carrier ship in place of the Yangwang U8 in the technology guide", () => {
    const article = getNewsArticles().find(item => item.id === "ev-and-phev-guide")!;
    expect(article.cover.key).toBe("news-guide-technology-09");
    for (const locale of ["mn", "en"] as const) {
      const keys = article.originals![locale]!.blocks.flatMap(block => block.kind === "photo" ? [block.key] : []);
      expect(keys).toContain("news-guide-technology-09");
      expect(keys).not.toContain("news-guide-technology-05");
    }
  });

  it("uses the BAW 212 card image as the cover in both languages", () => {
    const article = getNewsArticles().find(item => item.id === "212-4x4-buying-guide")!;
    for (const locale of ["mn", "en"] as const) {
      expect(newsCover(article, locale).key).toBe("news-guide-baw-cover");
    }
    expect(article.cover.key).toBe("news-guide-baw-cover");
  });

  it("never turns an unspecified date or a partial date into a made-up day", () => {
    const article = getNewsArticles()[0];
    const dated = (date: NewsArticle["date"]) => ({...article,date});
    expect(newsDate(dated(undefined),"mn")).toBe("");
    expect(newsDate(dated(undefined),"en")).toBe("");
    expect(newsDate(dated({value:"2022",precision:"year"}),"en")).toBe("2022");
    expect(newsDate(dated({value:"2022",precision:"year"}),"mn")).toBe("2022 он");
    expect(newsDate(dated({value:"2025-06",precision:"month"}),"en")).toBe("June 2025");
    expect(newsDate(dated({value:"2025-06",precision:"month"}),"mn")).toBe("2025 оны 6-р сар");
    expect(newsDate(dated({value:"2026-08-08",end:"2026-08-09",precision:"day"}),"mn")).toBe("2026.08.08–09");
    expect(newsDate(dated({value:"2025-10-01",precision:"day"}),"mn")).toBe("2025.10.01");
  });
});
