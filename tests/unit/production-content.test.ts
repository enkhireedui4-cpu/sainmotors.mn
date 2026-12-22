import { describe, expect, it, vi, afterEach } from "vitest";
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { collectStatuses, company, contentRegistry, getInternalBrands, hero } from "@/content";

afterEach(() => { vi.unstubAllEnvs(); vi.resetModules(); });

describe("publication review registry", () => {
  it("exports every nested status to the same review CSV without inventing an owner or approver", () => {
    const dir = mkdtempSync(path.join(os.tmpdir(), "sain-review-"));
    const output = path.join(dir, "checklist.csv");
    try {
      execFileSync(process.execPath, ["scripts/content-checklist.mjs", "--output", output]);
      expect(existsSync(output), "CLI writes the requested review artifact").toBe(true);
      const csv = readFileSync(output, "utf8");
      for (const entry of collectStatuses()) expect(csv, entry.path).toContain(`"${entry.path}"`);
      expect(csv).toContain('"corporateHome"');
      const brandPath = (slug: string) => {
        const index = contentRegistry.brands.findIndex(brand => brand.slug === slug);
        expect(index, slug).toBeGreaterThanOrEqual(0);
        return `brands[${index}]`;
      };
      expect(csv).toContain(`"${brandPath("soueast")}.teaser"`);
      expect(csv).not.toContain(`"${brandPath("jetour")}.summary"`);
      expect(csv).not.toContain(`"${brandPath("chery")}.summary"`);
      expect(csv).toContain(`"${brandPath("soueast")}.cardCopy"`);
      expect(csv).toContain(`"${brandPath("byd")}.gallery[0]"`);
      expect(csv).toContain('"Owner","Approver"');
      expect(csv).not.toContain("Энх-Ирээдүй (вэб)");
      expect(csv.charCodeAt(0)).toBe(0xfeff);
    } finally { rmSync(dir, { recursive: true, force: true }); }
  });

  it("approves only the user-confirmed eleven-brand fact while preserving unrelated review states", () => {
    expect(hero.title.status).toBe("approved");
    expect(hero.title.value.en).toBe("Official distributor of 11 brands");
    expect(company.distributorClaim.value.en).toBe("Sain Motors is the official distributor of 11 automotive brands in Mongolia.");
    expect(company.introduction.value.en).toContain("11 leading Chinese automotive brands");
    expect(company.introduction.status).not.toBe("approved");
    expect(getInternalBrands().every((brand) => brand.summary.status !== "approved")).toBe(true);
  });
});

describe("public-site indexing", () => {
  it.each([
    [undefined, undefined, undefined, undefined, false],
    ["0", "https://sainmotors.mn", undefined, undefined, false],
    ["1", "https://staging.sainmotors.mn", undefined, undefined, false],
    ["1", "https://sainmotors.mn/", undefined, undefined, true],
    [undefined, undefined, "production", "sainmotors.mn", true],
    [undefined, undefined, "production", "another-site.vercel.app", false],
    [undefined, "https://staging.sainmotors.mn", "production", "sainmotors.mn", false],
    ["1", "https://sainmotors.mn", "preview", "sainmotors.mn", false],
  ])("release=%s origin=%s environment=%s domain=%s permits indexing=%s", async (release, origin, environment, domain, indexable) => {
    vi.stubEnv("SITE_RELEASE", release);
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", origin);
    vi.stubEnv("VERCEL_ENV", environment);
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", domain);
    const { default: robots } = await import("@/app/robots");
    const result = robots();
    expect(result.rules).toEqual(indexable ? { userAgent: "*", allow: "/" } : { userAgent: "*", disallow: "/" });
    expect(Boolean(result.sitemap)).toBe(indexable);
  });
});

