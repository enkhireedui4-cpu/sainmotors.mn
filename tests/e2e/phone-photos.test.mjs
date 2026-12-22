import assert from "node:assert/strict";
import { test } from "node:test";
import { chromium } from "playwright-core";

const base = process.env.BASE_URL ?? "http://localhost:3300";
const executablePath = process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";

const shown = locator => locator.evaluate(async img => {
  img.loading = "eager";
  await img.decode();
  return new URL(img.currentSrc).pathname;
});

test("phones download smaller car photos and computers the originals", async () => {
  const browser = await chromium.launch({ executablePath });
  try {
    for (const [viewport, deviceScaleFactor, main, section, tile] of [
      [{ width: 390, height: 844 }, 3, "/resized/1200", "/resized/800", "/resized/400"],
      [{ width: 1440, height: 900 }, 1, "", "", "/resized/800"],
    ]) {
      const page = await browser.newPage({ viewport, deviceScaleFactor, reducedMotion: "reduce" });
      await page.goto(`${base}/mn/brochures/models/212-adventurer/`);
      assert.equal(await shown(page.locator("header img[fetchpriority=high]")), `${main}/212-models/adventurer-hero.webp`);
      assert.equal(await shown(page.locator("[data-angle-image]")), `${section}/212-models/adventure-green.webp`);
      assert.match(await shown(page.locator("#adventurer-gallery li img").first()), new RegExp(`^${tile}/212-models/adventurer-gallery-`));
      await page.close();
    }
  } finally {
    await browser.close();
  }
});

test("the RELY R8 backgrounds wait until the visitor scrolls near them", async () => {
  const browser = await chromium.launch({ executablePath });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
    const files = [];
    page.on("request", request => files.push(new URL(request.url()).pathname));
    await page.goto(`${base}/mn/brands/rely/`, { waitUntil: "networkidle" });
    const background = "/rely-r8/powertrain-bg-mobile.webp";
    assert.ok(!files.includes(background));
    const loaded = page.waitForResponse(response => response.url().endsWith(background));
    await page.locator(".r8-powertrains").scrollIntoViewIfNeeded();
    assert.equal((await loaded).status(), 200);
  } finally {
    await browser.close();
  }
});
