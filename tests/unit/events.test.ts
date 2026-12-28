import { describe, expect, it } from "vitest";
import { driveEvents, testDrive } from "@/content";

describe("MEGA TEST DRIVE content", () => {
  it("lists editions newest first, each with valid days and a venue in both languages", () => {
    const editions = driveEvents.map((event) => event.edition);
    expect(editions).toEqual([...editions].sort((a, b) => b - a));
    for (const event of driveEvents) {
      expect(event.days[0] <= event.days[1], event.id).toBe(true);
      expect(Number.isNaN(Date.parse(event.days[0])), event.id).toBe(false);
      expect(event.venue.mn && event.venue.en, event.id).toBeTruthy();
      expect(event.source, event.id).toBeTruthy();
    }
  });

  it("self-hosts every film, with one teaser loop for the featured edition", () => {
    const films = driveEvents.filter((event) => event.film);
    expect(films.map((event) => event.edition)).toEqual([7]);
    for (const event of films) expect(event.film!.full, event.id).toMatch(/^\/video\/.+\.mp4$/);
    const teasers = films.filter((event) => event.film!.teaser);
    expect(teasers).toHaveLength(1);
    expect(teasers[0].film!.teaser).toMatch(/^\/video\/.+\.mp4$/);
  });

  it("gives every edition a written heading and story, kept as draft until sign-off", () => {
    for (const event of driveEvents) {
      expect(event.headline?.value.mn, event.id).toMatch(new RegExp(`^MEGA TEST DRIVE ${event.edition}`));
      expect(event.story?.value.mn.split("\n\n").length, event.id).toBeGreaterThan(1);
      expect(event.story?.status, event.id).toBe("draft");
    }
  });

  it("keeps its copy unapproved until the content team signs it off", () => {
    expect(testDrive.status).not.toBe("approved");
  });
});
