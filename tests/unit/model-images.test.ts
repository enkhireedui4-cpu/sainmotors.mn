import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import { sealionAssets, sealionCabins, sealionColors } from "@/content/byd";
import { sharkCabin, sharkPaints } from "@/content/byd-profiles";
import { r8Content } from "@/content/rely-r8";

type Photo = { src: string; width: number; height: number };

function photosIn(value: unknown, seen = new Set<object>()): Photo[] {
  if (typeof value !== "object" || value === null || seen.has(value)) return [];
  seen.add(value);
  const { src, width, height } = value as Partial<Photo>;
  const own = typeof src === "string" && /^\/(?!media\/).*\.(webp|png|jpe?g)$/.test(src) && width && height ? [{ src, width, height }] : [];
  return [...own, ...Object.values(value).flatMap(child => photosIn(child, seen))];
}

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

  it("declares the real size of every photo, so phones pick the right file", async () => {
    const names = readdirSync("src/content").filter(name => name.endsWith(".ts")).map(name => name.slice(0, -3));
    const photos = photosIn(await Promise.all(names.map(name => import(`../../src/content/${name}.ts`))));
    expect(photos.length).toBeGreaterThan(200);
    const wrong = await Promise.all(photos.map(async ({ src, width, height }) => {
      const file = await sharp(path.join("public", src)).metadata();
      return file.width === width && file.height === height ? [] : [`${src}: ${width}x${height}, file is ${file.width}x${file.height}`];
    }));
    expect(wrong.flat()).toEqual([]);
  }, 60_000);
});
