import { describe, expect, it } from "vitest";
import { resized } from "@/lib/photos";

describe("smaller copies of a photo", () => {
  it("points local photos at the copy made by the build", () => {
    expect(resized("/aito-7/hero.webp", 1200)).toBe("/resized/1200/aito-7/hero.webp");
    expect(resized("/soueast-models/s07/source/DSC07591(1).jpg", 800)).toBe("/resized/800/soueast-models/s07/source/DSC07591(1).webp");
    expect(resized("/video/212-longwind-poster.webp?v=2", 1200)).toBe("/resized/1200/video/212-longwind-poster.webp");
  });

  it("leaves photos that already have sizes, or live on another site, alone", () => {
    expect(resized("/media/brand-212-1440.webp", 1200)).toBe("/media/brand-212-1440.webp");
    expect(resized("https://jetour.mn/cms-media/car.webp", 800)).toBe("https://jetour.mn/cms-media/car.webp");
  });
});
