import assert from "node:assert/strict";
import { test } from "node:test";
import { chromium } from "playwright-core";

const base = process.env.BASE_URL ?? "http://localhost:3300";
const executablePath = process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";

test("AITO 9 opens from the bilingual catalogue and keeps the interior colour when seating changes", async () => {
  const browser = await chromium.launch({ executablePath });
  try {
    const page = await browser.newPage({ reducedMotion: "reduce" });
    for (const [locale, width] of [["mn", 320], ["en", 1440]]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(base + "/" + locale + "/brands/aito/");
      const card = page.locator(".brochure-card").filter({ has: page.getByRole("heading", { name: "AITO 9", exact: true }) });
      const link = card.locator(".brochure-model-link");
      const route = "/" + locale + "/brands/aito/9/";
      assert.equal(await link.getAttribute("href"), route);
      await link.click();
      await page.waitForURL(base + route);
      const hero = page.locator('[data-model="aito-9"] header video');
      assert.equal(await hero.getAttribute("poster"), "/resized/1200/aito-9/hero.webp");
      assert.equal(await hero.evaluate(video => video.paused && video.currentTime === 0), true);

      const exterior = page.locator("#aito-9-exterior");
      assert.equal(await exterior.getByRole("button").count(), 5);
      const green = exterior.getByRole("button", { name: locale === "mn" ? "Гүн ногоон" : "Deep Green" });
      await green.focus();
      await page.keyboard.press("Enter");
      await exterior.locator('img[src="/aito-9/exterior-green.webp"]').waitFor();
      assert.equal(await green.getAttribute("aria-pressed"), "true");

      const inside = page.locator("#aito-9-interior");
      const seats = inside.getByRole("group", { name: locale === "mn" ? "Суудлын байрлал" : "Seating layout" });
      const six = seats.getByRole("button", { name: locale === "mn" ? "6 суудалтай" : "6 seats" });
      const five = seats.getByRole("button", { name: locale === "mn" ? "5 суудалтай" : "5 seats" });
      const camel = inside.getByRole("button", { name: locale === "mn" ? "Бор шаргал" : "Camel" });
      assert.equal(await six.getAttribute("aria-pressed"), "true");
      await camel.click();
      await inside.locator('img[src="/aito-9/cabin-6-camel.webp"]').waitFor();
      await five.focus();
      await page.keyboard.press("Enter");
      const preview = inside.locator('img[src="/aito-9/cabin-5-camel.webp"]');
      await preview.scrollIntoViewIfNeeded();
      await preview.evaluate(image => image.decode());
      assert.equal(await five.getAttribute("aria-pressed"), "true");
      assert.equal(await camel.getAttribute("aria-pressed"), "true");

      const specs = page.locator("#aito-9-specifications");
      assert.equal(await specs.getByRole("columnheader", { name: "REEV" }).count(), 1);
      assert.match(await specs.locator("table").innerText(), /1,210[\s\S]*496[\s\S]*4\.9/);
      assert.equal(await specs.locator("a").getAttribute("href"), `/${locale}/brochures/aito-m9/`);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
      const legacy = await page.request.get(base + "/" + locale + "/brochures/models/aito-m9/index.html?ref=legacy", { maxRedirects: 0 });
      assert.equal(legacy.status(), 301);
      assert.equal(legacy.headers().location, route + "?ref=legacy");
    }
  } finally {
    await browser.close();
  }
});

test("AITO 9 autoplays its hero film inline and sends both requests to Sansar", async () => {
  const browser = await chromium.launch({ executablePath });
  try {
    const page = await browser.newPage();
    const requests = [];
    await page.route("**/functions/v1/submit-feedback", route => {
      requests.push(route.request().postDataJSON());
      return route.fulfill({ status: 201, json: { id: "aito-9-test" } });
    });
    for (const [width, topic, message] of [
      [390, "test-drive", "Test drive"],
      [1440, "information", "More information"],
    ]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(base + "/en/brands/aito/9/");
      const video = page.locator('[data-model="aito-9"] header video');
      assert.equal(await video.evaluate(film => film.muted && film.loop && film.playsInline && film.controls), true);
      assert.equal(await video.evaluate(film => getComputedStyle(film).objectFit), "contain");
      await page.waitForFunction(() => {
        const film = document.querySelector('[data-model="aito-9"] header video');
        return film.readyState >= 2 && !film.paused && film.currentTime > 0;
      });
      assert.equal(await page.evaluate(() => window.scrollY), 0);
      await page.locator('a[href="#aito-9-enquiry-' + topic + '"]').first().click();
      const enquiry = page.locator("#aito-9-enquiry");
      await enquiry.locator('input[name="topic"][value="' + topic + '"]:checked').waitFor();
      await enquiry.locator('input[name="name"]').fill("Synthetic AITO lead");
      await enquiry.locator('input[name="phone"]').fill("00000000");
      await enquiry.locator('input[name="consent"]').check();
      await enquiry.getByRole("button", { name: "Send enquiry" }).click();
      await enquiry.getByRole("status").waitFor();
      assert.equal(requests.at(-1).message, "AITO 9\n" + message);
      assert.equal(requests.at(-1).showroom, "sansar");
    }
    assert.equal(requests.length, 2);
  } finally {
    await browser.close();
  }
});
