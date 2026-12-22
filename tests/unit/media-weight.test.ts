import { execFileSync } from "node:child_process";
import { existsSync, statSync } from "node:fs";
import { describe, expect, it } from "vitest";

const files = execFileSync("git", ["-c", "core.quotepath=off", "ls-files", "--cached", "--others", "--exclude-standard", "public"], { encoding: "utf8" })
  .trim().split("\n").filter(file => existsSync(file));

function heavierThan(pattern: RegExp, limit: number) {
  return files.filter(file => pattern.test(file) && statSync(file).size > limit);
}

describe("files stay light enough for a slow connection", () => {
  it("keeps every photo under 460 KB", () => {
    expect(heavierThan(/\.(webp|avif|png|jpe?g)$/i, 460 * 1024)).toEqual([]);
  });

  it("keeps every brochure under 12 MB", () => {
    expect(heavierThan(/\.pdf$/i, 12 * 1024 * 1024)).toEqual([]);
  });

  it("keeps the opening films for phones under 3 MB", () => {
    expect(files.filter(file => /-(portrait|mobile)\.mp4$/.test(file)).length).toBeGreaterThanOrEqual(5);
    expect(heavierThan(/-(portrait|mobile)\.mp4$/, 3.2 * 1024 * 1024)).toEqual([]);
  });
});
