import { describe, expect, it, vi } from "vitest";
import { loadWorkspaceSnapshot, parseWorkspaceSnapshot } from "../../src/lib/workspace-content-schema";

const published = {
  version: "publish-42",
  entries: {
    "rely-r8": {
      kind: "model",
      title: { en: "RELY R8" },
      description: { mn: "Тест драйв", en: "Available for a test drive" },
      priceMnt: 65000000,
      image: "https://jetour.mn/cms-media/vehicles/r8.webp",
      gallery: ["/media/rely-r8.webp"],
      brochure: "https://sainmotors.mn/brochures/rely-r8/brochure.pdf",
    },
  },
};

describe("workspace content snapshots", () => {
  it.each(["/video/mtd7-full.mp4", "https://content123.public.blob.vercel-storage.com/gallery/model.webm", null])("preserves a valid video override %s", video => {
    expect(parseWorkspaceSnapshot({ version: "v1", entries: { "rely-r8": { kind: "model", video, gallery: [] } } }).entries["rely-r8"])
      .toEqual({ kind: "model", video, gallery: [] });
  });

  it.each([
    "//content.public.blob.vercel-storage.com/film.mp4",
    "https://public.blob.vercel-storage.com/film.mp4",
    "https://content.public.blob.vercel-storage.com.evil.test/film.mp4",
    "https://content.public.blob.vercel-storage.com:8443/film.mp4",
    "http://content.public.blob.vercel-storage.com/film.mp4",
    "https://user@content.public.blob.vercel-storage.com/film.mp4",
    "https://content.public.blob.vercel-storage.com/film.exe",
    "https://jetour.mn/cms-media/film.mp4",
    "/..//evil.test/film.mp4",
  ])("rejects unsafe video URLs such as %s", video => {
    expect(() => parseWorkspaceSnapshot({ version: "v1", entries: { "rely-r8": { kind: "model", video } } })).toThrow(/video/);
  });
  it("validates approved fields and normalizes the site's own absolute media URLs", () => {
    const entry = parseWorkspaceSnapshot(published).entries["rely-r8"];
    expect(entry).toEqual({ ...published.entries["rely-r8"], brochure: "/brochures/rely-r8/brochure.pdf" });
  });

  it("accepts canonical extensionless workspace media URLs", () => {
    const image = "https://jetour.mn/cms-media/11111111-1111-4111-8111-111111111111";
    const brochure = "https://jetour.mn/cms-media/22222222-2222-4222-8222-222222222222";
    expect(parseWorkspaceSnapshot({ version: "v1", entries: { "rely-r8": { kind: "model", image, gallery: [image], brochure } } }).entries["rely-r8"])
      .toEqual({ kind: "model", image, gallery: [image], brochure });
  });

  it.each([
    "//elsewhere.example/photo.webp",
    "/\\elsewhere.example/photo.webp",
    "/..//elsewhere.example/photo.webp",
    "https://sainmotors.mn//elsewhere.example/photo.webp",
    "https://jetour.mn/cms-media/%2e%2e/private.webp",
    "https://jetour.mn/cms-media/prefix%2f..%2fprivate.webp",
    "https://jetour.mn/other/photo.webp",
    "https://jetour.mn/cms-media/not-an-asset-id",
    "https://jetour.mn.example/cms-media/photo.webp",
    "https://jetour.mn:444/cms-media/photo.webp",
    "javascript:alert(1)",
  ])("rejects unsafe media URLs such as %s", image => {
    expect(() => parseWorkspaceSnapshot({ version: "v1", entries: { "rely-r8": { kind: "model", image } } })).toThrow(/image/);
  });

  it.each([
    { kind: "model", title: { fr: "Titre" } },
    { kind: "model", priceMnt: -1 },
    { kind: "model", brochure: "/media/vehicle.html" },
    { kind: "showroom", priceMnt: 50 },
    { kind: "news", script: "alert(1)" },
    { kind: "unknown" },
  ])("rejects malformed and unsupported fields %#", entry => {
    expect(() => parseWorkspaceSnapshot({ version: "v1", entries: { "rely-r8": entry } })).toThrow(/workspace content/i);
  });

  it("uses bundled content only when the feed is absent", async () => {
    expect(await loadWorkspaceSnapshot(undefined)).toEqual({ version: "bundled", entries: {} });
    await expect(loadWorkspaceSnapshot("", async () => new Response())).rejects.toThrow(/WORKSPACE_CONTENT_URL/);
  });

  it("fails a configured build when the feed responds with invalid JSON or HTTP errors", async () => {
    const url = "https://content.example/workspace";
    await expect(loadWorkspaceSnapshot(url, async () => new Response("{}"))).rejects.toThrow(/version/);
    await expect(loadWorkspaceSnapshot(url, async () => new Response("missing", { status: 404 }))).rejects.toThrow(/404/);
  });

  it("returns a validated snapshot from a configured feed", async () => {
    const snapshot = await loadWorkspaceSnapshot("https://content.example/workspace", async () => Response.json(published));
    expect(snapshot).toEqual(parseWorkspaceSnapshot(published));
  });
});

describe("workspace catalog defaults", () => {
  it("reports bundled content even when a published snapshot overrides it", async () => {
    vi.resetModules();
    vi.stubEnv("SAIN_WORKSPACE_PUBLIC_SNAPSHOT", JSON.stringify({ version: "custom", entries: {
      "rely-r8": { kind: "model", title: { en: "Published R8" }, image: "/media/override.webp" },
      "mega-test-drive-6": { kind: "news", title: { en: "Published event" }, video: null, gallery: [] },
    } }));
    try {
      const { GET } = await import("../../src/app/workspace-content.json/route");
      const { catalog, version } = await GET().json();
      expect(version).toBe("custom");
      expect(catalog["rely-r8"].defaults).toMatchObject({ kind: "model", title: { en: "RELY R8" }, image: "/rely-r8/hero-1-clean.webp", brochure: "/rely-r8/RELY-R8-brochure.pdf" });
      expect(catalog["mega-test-drive-6"].defaults).toMatchObject({ kind: "news", image: expect.stringMatching(/^\/media\//), gallery: expect.arrayContaining([expect.stringMatching(/^\/media\//)]) });
      expect(catalog["mega-test-drive-6"].defaults.video).toBeUndefined();
      expect(catalog["mega-test-drive-7"]).toBeUndefined();
      expect(catalog["aito-m5"].defaults.video).toBe("/aito-5/film.mp4");
      expect(catalog["aito-m5"].defaults.description.en).toMatch(/^Electric drive/);
      expect(catalog["dolgoon-nuur"].defaults.title.en).toBe("Dolgoon Nuur showroom");
      expect(catalog.financing.defaults.description.en).toBeTruthy();
    } finally {
      vi.unstubAllEnvs();
      vi.resetModules();
    }
  });
});
