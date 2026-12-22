import assert from "node:assert/strict";
import { test } from "node:test";
import { chromium } from "playwright-core";

const base = process.env.BASE_URL ?? "http://localhost:3300";
const executablePath = process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";

test("AITO 7 is reachable from the catalogue and offers localised colour, technology and brochure controls", async () => {
  const browser = await chromium.launch({ executablePath });
  try {
    const page = await browser.newPage({ reducedMotion: "reduce" });
    for (const [locale, width] of [["mn", 320], ["en", 1440]]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`${base}/${locale}/brands/aito/`);
      const card = page.locator(".brochure-card").filter({ has: page.getByRole("heading", { name: "AITO 7", exact: true }) });
      const route = `/${locale}/brands/aito/7/`;
      assert.equal(await card.locator(".brochure-model-link").getAttribute("href"), route);
      await card.locator(".brochure-model-link").click();
      await page.waitForURL(base + route);
      assert.equal(await page.getByRole("heading", { name: "AITO 7", level: 1 }).count(), 1);
      const hero = page.locator('[data-model="aito-7"] header video');
      assert.equal(await hero.count(), 1);
      assert.equal(await hero.getAttribute("poster"), "/resized/1200/aito-7/hero.webp");
      assert.equal(await hero.evaluate(video => video.paused && video.currentTime === 0), true);
      assert.equal((await page.request.head(base + "/aito-7/hero.webp")).status(), 200);
      for (const [section, count, name, image] of [
        ["exterior", 5, locale === "mn" ? "Керамик цагаан" : "Ceramic White", "exterior-white"],
        ["interior", 4, locale === "mn" ? "Зааны ясан цагаан" : "Ivory", "interior-ivory"],
        ["technology", 2, locale === "mn" ? "Салоны технологи" : "Cabin technology", "cabin-tech"],
      ]) {
        const region = page.locator(`#aito-7-${section}`);
        assert.equal(await region.getByRole("button").count(), count);
        const option = region.getByRole("button", { name, exact: true });
        await option.focus();
        await page.keyboard.press("Enter");
        const preview = region.locator(`img[src="/aito-7/${image}.webp"]`);
        await preview.waitFor();
        await preview.scrollIntoViewIfNeeded();
        await page.waitForFunction(src => document.querySelector(`img[src="${src}"]`)?.naturalWidth > 0, `/aito-7/${image}.webp`);
        assert.equal(await option.getAttribute("aria-pressed"), "true");
      }
      const specs = page.locator("#aito-7-specifications");
      assert.match(await specs.locator("table").innerText(), /1,150\s+1,050[\s\S]+268\s+442[\s\S]+7\.8\s+4\.8/);
      assert.equal(await specs.locator(".button").getAttribute("href"), `/${locale}/brochures/aito-m7/`);
      assert.equal((await page.request.head(base + "/brochures/aito-m7/brochure.pdf")).headers()["content-type"], "application/pdf");
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
      const legacy = await page.request.get(`${base}/${locale}/brochures/models/aito-m7/index.html?ref=test`, { maxRedirects: 0 });
      assert.equal(legacy.status(), 301);
      assert.equal(legacy.headers().location, route + "?ref=test");
    }
  } finally {
    await browser.close();
  }
});

test("AITO 7 film autoplays in the hero and both forms send the model and showroom", async () => {
  const browser = await chromium.launch({ executablePath });
  try {
    const page = await browser.newPage();
    const requests = [];
    await page.route("**/functions/v1/submit-feedback", route => {
      requests.push(route.request().postDataJSON());
      return route.fulfill({ status: 201, json: { id: "aito-7-test" } });
    });
    for (const [width, topic, message] of [
      [390, "test-drive", "Test drive"],
      [1440, "information", "More information"],
    ]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`${base}/en/brands/aito/7/`);
      const video = page.locator('[data-model="aito-7"] header video');
      assert.equal(await video.count(), 1);
      assert.equal(await page.locator('[data-model="aito-7"] video').count(), 1);
      assert.equal(await video.evaluate(film => film.loop && film.muted && film.playsInline), true);
      assert.equal(await video.evaluate(film => getComputedStyle(film).objectFit), "cover");
      await page.waitForFunction(() => {
        const film = document.querySelector('[data-model="aito-7"] header video');
        return film.readyState >= 2 && !film.paused && film.currentTime > 0;
      });
      assert.equal(await page.evaluate(() => window.scrollY), 0);
      await page.locator("#aito-7-technology").scrollIntoViewIfNeeded();
      await page.waitForFunction(() => document.querySelector('[data-model="aito-7"] header video').paused);
      assert.equal(await page.getByRole("link", { name: "Showroom" }).first().getAttribute("href"), "/en/locations/?brand=aito#sansar");

      await page.locator(`a[href="#aito-7-enquiry-${topic}"]`).first().click();
      const enquiry = page.locator("#aito-7-enquiry");
      await enquiry.locator(`input[name="topic"][value="${topic}"]:checked`).waitFor();
      await enquiry.locator('input[name="name"]').fill("Synthetic AITO lead");
      await enquiry.locator('input[name="phone"]').fill("00000000");
      await enquiry.locator('input[name="consent"]').check();
      await enquiry.getByRole("button", { name: "Send enquiry" }).click();
      await enquiry.getByRole("status").waitFor();
      assert.equal(requests.at(-1).message, `AITO 7\n${message}`);
      assert.equal(requests.at(-1).showroom, "sansar");
    }
    assert.equal(requests.length, 2);
  } finally {
    await browser.close();
  }
});
