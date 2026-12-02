import assert from "node:assert/strict";
import { test } from "node:test";
import { chromium } from "playwright-core";

const base = process.env.BASE_URL ?? "http://localhost:3300";
const executablePath = process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";

test("the homepage opens the localized model catalogue and showroom hours", async () => {
  const browser = await chromium.launch({ executablePath, headless: true });
  try {
    for (const [locale, viewport] of [
      ["mn", { width: 390, height: 844 }],
      ["en", { width: 1440, height: 900 }],
    ]) {
      const page = await browser.newPage({ viewport, reducedMotion: "reduce" });
      try {
        await page.goto(base + "/" + locale + "/");
        const hero = page.locator(".home-orbit-hero");
        const catalogue = hero.locator('a[href="/' + locale + '/brochures/"]');
        const showrooms = hero.locator('a[href="/' + locale + '/locations/#network-directory"]');
        for (const link of [catalogue, showrooms, hero.locator('a[href="tel:+97670108855"]')]) {
          const box = await link.boundingBox();
          assert.ok(box && box.width >= 44 && box.height >= 44 && box.y + box.height <= viewport.height);
        }
        await catalogue.click();
        await page.waitForURL("**/" + locale + "/brochures/");
        await page.locator("#brochure-models-heading").waitFor();
        await page.goBack();
        await showrooms.click();
        await page.waitForURL("**/" + locale + "/locations/#network-directory");
        const showroom = page.locator("#jetour-c1");
        await showroom.getByRole("button").click();
        await showroom.getByText("10:30 – 19:30", { exact: true }).waitFor();
      } finally { await page.close(); }
    }
  } finally { await browser.close(); }
});

test("every homepage brand and featured car has a real destination and the footer offers a direct call", async () => {
  const browser = await chromium.launch({ executablePath, headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
    await page.goto(base + "/mn/");
    const brands = page.locator("#home-brands");
    assert.equal(await brands.locator("li a[href]").count(), 11);
    const featured = page.locator(".orbit-photo-strip");
    assert.equal(await featured.locator("a[href]").count(), 4);
    assert.equal(await featured.getByRole("link", { name: "BYD TI 7", exact: true }).getAttribute("href"), "/mn/brands/byd/ti-7/");
    assert.equal(await page.locator('.orbis-footer a[href="tel:+97670108855"]').count(), 1);
    for (const social of await page.locator(".orbis-footer__socials a").all()) {
      const box = await social.boundingBox();
      assert.ok(box && box.width >= 44 && box.height >= 44);
    }
    await brands.getByRole("link", { name: "FAW BESTUNE", exact: true }).click();
    await page.waitForURL("**/mn/brochures/?brand=bestune#catalog");
    await page.getByRole("button", { name: "FAW BESTUNE", exact: true, pressed: true }).waitFor();
    assert.equal(await page.locator(".brochure-group").count(), 1);
  } finally { await browser.close(); }
});

test("the video control leaves the sales actions fully tappable on small screens", async () => {
  const browser = await chromium.launch({ executablePath, headless: true });
  try {
    const page = await browser.newPage({ isMobile: true, hasTouch: true, reducedMotion: "no-preference" });
    for (const locale of ["mn", "en"]) {
      for (const [width, height] of [[280, 500], [320, 480], [320, 568], [480, 270], [568, 320], [667, 260]]) {
        await page.setViewportSize({ width, height });
        await page.goto(base + "/" + locale + "/");
        const playback = page.locator(".cinematic-hero__playback");
        await playback.waitFor();
        const control = await playback.boundingBox();
        const actions = page.locator(".home-orbit-hero__actions a");
        for (const action of await actions.all()) {
          const box = await action.boundingBox();
          const overlaps = box.x < control.x + control.width && box.x + box.width > control.x
            && box.y < control.y + control.height && box.y + box.height > control.y;
          assert.equal(overlaps, false, `${locale} at ${width}×${height}: ${await action.innerText()}`);
        }
      }
    }
  } finally { await browser.close(); }
});
