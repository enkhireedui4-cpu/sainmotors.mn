import { readFileSync } from "node:fs";
import { expect, it } from "vitest";

it("starts to play the homepage film before the whole file has arrived", () => {
  for (const name of ["showroom-film", "showroom-film-mobile", "showroom-film-portrait"]) {
    const film = readFileSync(`public/video/hero/${name}.mp4`);
    expect(film.indexOf("moov")).toBeLessThan(film.indexOf("mdat"));
  }
});
