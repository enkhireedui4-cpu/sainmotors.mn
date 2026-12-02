import assert from "node:assert/strict";
import { test } from "node:test";
import { chromium } from "playwright-core";

const base = process.env.BASE_URL ?? "http://localhost:3300";
const executablePath = process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";

test("AITO 5 opens from the AITO catalogue and offers working model controls in both languages", async () => {
  const browser = await chromium.launch({ executablePath });
  try {
    const page = await browser.newPage({ reducedMotion: "reduce" });
    for (const [locale, width] of [["mn", 320], ["en", 1440]]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`${base}/${locale}/brands/aito/`);
      const card = page.locator(".brochure-card").filter({ has: page.getByRole("heading", { name: "AITO 5", exact: true }) });
      const route = `/${locale}/brands/aito/5/`;
      assert.equal(await card.locator(".brochure-model-link").getAttribute("href"), route);
      await card.locator(".brochure-model-link").click();
      await page.waitForURL(base + route);
      assert.equal(await page.getByRole("heading", { level: 1, name: "AITO 5" }).count(), 1);
      for (const [region, option, image] of [
        ["#aito-5-exterior", locale === "mn" ? "Тас хар" : "Midnight Black", "exterior-black.webp"],
        ["#aito-5-interior", locale === "mn" ? "Элсэн шаргал" : "Beige", "interior-beige.webp"],
        ["#aito-5-technology", locale === "mn" ? "Явах эд анги" : "Chassis", "suspension.webp"],
      ]) {
        const section = page.locator(region);
        const button = section.getByRole("button", { name: option, exact: true });
        await button.focus();
        await page.keyboard.press("Enter");
        await section.locator(`img[src="/aito-5/${image}"]`).waitFor();
        assert.equal(await button.getAttribute("aria-pressed"), "true");
      }
      assert.equal(await page.locator("#aito-5-specifications a[href='/brochures/aito-m5/brochure.pdf']").count(), 1);
      assert.match(await page.locator("#aito-5-specifications table").innerText(), /1,210\s+1,130/);
      assert.equal(await page.locator("#aito-5-film video").getAttribute("preload"), "none");
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
      assert.equal((await page.request.get(`${base}/${locale}/brochures/models/aito-m5/`, { maxRedirects: 0 })).headers().location, route);
    }
  } finally {
    await browser.close();
  }
});

test("AITO 5 sends model-specific test-drive and information enquiries to the existing endpoint", async () => {
  const browser = await chromium.launch({ executablePath });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const requests = [];
    await page.route("**/functions/v1/submit-feedback", route => {
      requests.push(route.request().postDataJSON());
      return route.fulfill({ status: 201, json: { id: "aito-5-test" } });
    });
    for (const [topic, message] of [["test-drive", "Test drive"], ["information", "More information"]]) {
      await page.goto(`${base}/en/brands/aito/5/`);
      await page.locator(`a[href="#aito-5-enquiry-${topic}"]`).first().click();
      const enquiry = page.locator("#aito-5-enquiry");
      await enquiry.locator(`input[name="topic"][value="${topic}"]:checked`).waitFor();
      await enquiry.locator('input[name="name"]').fill("Synthetic AITO lead");
      await enquiry.locator('input[name="phone"]').fill("00000000");
      await enquiry.locator('input[name="consent"]').check();
      await enquiry.getByRole("button", { name: "Send enquiry" }).click();
      await enquiry.getByRole("status").waitFor();
      assert.equal(requests.at(-1).message, `AITO 5\n${message}`);
      assert.equal(requests.at(-1).showroom, "sansar");
    }
    assert.equal(requests.length, 2);
  } finally {
    await browser.close();
  }
});

test("AITO 5 film autoplays muted and loops on phone and desktop when in view", async () => {
  const browser = await chromium.launch({ executablePath });
  try {
    for (const width of [390, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "no-preference" });
      await page.goto(`${base}/mn/brands/aito/5/`);
      const video = page.locator("#aito-5-film video");
      assert.equal(await video.evaluate(element => element.loop && element.muted && element.playsInline), true);
      await video.scrollIntoViewIfNeeded();
      await page.waitForFunction(() => {
        const film = document.querySelector("#aito-5-film video");
        return film.readyState >= 2 && !film.paused && film.currentTime > 0;
      });
      await page.locator("h1").scrollIntoViewIfNeeded();
      await page.waitForFunction(() => document.querySelector("#aito-5-film video").paused);
      await page.close();
    }
  } finally {
    await browser.close();
  }
});

test("the AITO showroom opens its verified Google Maps pin in both languages", async () => {
  const browser = await chromium.launch({ executablePath });
  try {
    const page = await browser.newPage();
    const destination = "https://maps.app.goo.gl/gaA9bbEakpvoLXQo7";
    for (const locale of ["mn", "en"]) {
      await page.goto(`${base}/${locale}/brands/aito/5/`);
      await page.locator(`a[href="/${locale}/locations/?brand=aito#sansar"]`).first().click();
      await page.locator(".location-directory[data-ready='true']").waitFor();
      const directions = page.locator("#sansar .location-directory__map");
      await directions.waitFor();
      assert.equal(await directions.getAttribute("href"), destination);
      await page.locator(".network-pin--exact").waitFor();
      await page.goto(`${base}/${locale}/contact/?intent=sales&brand=aito#enquiry-heading`);
      await page.locator(`[data-enquiry-contact] a[href="${destination}"]`).waitFor();
    }
  } finally {
    await browser.close();
  }
});
