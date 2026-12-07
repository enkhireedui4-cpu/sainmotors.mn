import { describe, expect, it } from "vitest";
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
