import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { sealionAssets, sealionCabins, sealionColors } from "@/content/byd";
import { sharkCabin, sharkPaints } from "@/content/byd-profiles";
import { r8Content } from "@/content/rely-r8";

/** These file names are assembled in the browser, so a text search for them finds nothing. */
const missing = (sources: string[]) => sources.filter(src => !existsSync(path.join("public", src)));

describe("model viewer images", () => {
  it("has a photo for every SEALION 6 paint and cabin colour", () => {
    expect(missing([...sealionColors, ...sealionCabins].map(({ id }) => `${sealionAssets}/${id}.webp`))).toEqual([]);
  });

  it("has a photo for every SHARK 6 paint and angle", () => {
    expect(missing([sharkCabin.src, ...sharkPaints.flatMap(([id]) => [`/byd-shark-6/${id}.webp`, `/byd-shark-6/${id}-side.webp`])])).toEqual([]);
  });

  it("has every RELY R8 terrain and feature photo", () => {
    for (const copy of Object.values(r8Content)) {
      expect(missing([
        ...copy.terrains.flatMap((_, index) => [`/rely-r8/terrain-${index + 1}.webp`, `/rely-r8/terrain-${index + 1}-mobile.webp`]),
        ...copy.features.flatMap(feature => feature.details.map(detail => `/rely-r8/detail-${detail.image}.webp`)),
      ])).toEqual([]);
    }
  });
});
