import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { chromium } from "playwright-core";

const BASE = process.env.BASE_URL ?? "http://localhost:3300";
const executablePath = process.env.CHROME_PATH ?? [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/usr/bin/google-chrome",
].find((path) => existsSync(path));
let browser;

before(async () => {
  assert.ok(executablePath, "Set CHROME_PATH to an installed Chrome or Edge");
  browser = await chromium.launch({ executablePath });
});

after(async () => { await browser?.close(); });

async function reviewContext(options = {}) {
  const context = await browser.newContext(options);
  await context.route("https://tile.openstreetmap.org/**", route => route.abort());
  return context;
}
async function reviewPage(options = {}) {
  return (await reviewContext(options)).newPage();
}

test("language switching preserves dynamically selected location filters and the anchor", async () => {
  const page = await reviewPage({ viewport: { width: 1440, height: 900 } });
  try {
    await page.goto(`${BASE}/mn/locations/#main`);
    await page.locator(".location-directory[data-ready='true']").waitFor();
    await page.locator("select").nth(0).selectOption("maxus");
    await page.locator("select").nth(1).selectOption("darkhan");
    await page.locator(".site-header__inner > .lang-switch a[lang=en]").click();
    await page.waitForURL("**/en/locations/**");
    const url = new URL(page.url());
    assert.equal(url.searchParams.get("brand"), "maxus");
    assert.equal(url.searchParams.get("city"), "darkhan");
    assert.equal(url.hash, "#main");
    await page.locator(".location-directory[data-ready='true']").waitFor();
    assert.equal(await page.locator(".location-directory__row").count(), 1);
  } finally { await page.close(); }
});

test("locations routes have complete server-rendered contact rows in both languages without JavaScript", async () => {
  const context = await reviewContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    for (const locale of ["mn", "en"]) {
      const response = await page.goto(`${BASE}/${locale}/locations/`);
      assert.equal(response.status(), 200);
      assert.equal(await page.locator("h1").count(), 1);
      assert.equal(await page.locator(".location-directory__row").count(), 8);
      assert.equal(await page.locator(".location-directory__row a[href^='tel:']").count(), 12);
      assert.equal(await page.locator(".location-directory__map").count(), 8);
      assert.equal(await page.locator("noscript").count() > 0, true);
    }
  } finally { await context.close(); }
});

test("brand and city filters intersect, create a shareable URL, and restore after refresh and Back", async () => {
  const context = await reviewContext();
  try {
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(`${BASE}/en/locations/?utm_source=partner`);
    await page.locator(".location-directory[data-ready='true']").waitFor();
    await page.getByLabel("Brand", { exact: true }).selectOption("jetour");
    await page.waitForFunction(() => document.querySelectorAll(".location-directory__row").length === 2);
    assert.equal(new URL(page.url()).searchParams.get("brand"), "jetour");
    await page.getByLabel("City", { exact: true }).selectOption("darkhan");
    await page.getByRole("heading", { name: "No matching locations" }).waitFor();
    assert.equal(await page.locator(".location-directory__row").count(), 0);
    assert.match(await page.locator(".location-directory__empty").innerText(), /Change the brand or city/);
    assert.equal(new URL(page.url()).searchParams.get("city"), "darkhan");
    assert.equal(new URL(page.url()).searchParams.get("utm_source"), "partner");
    await page.reload();
    await page.getByRole("heading", { name: "No matching locations" }).waitFor();
    assert.equal(await page.getByLabel("Brand", { exact: true }).inputValue(), "jetour");
    assert.equal(await page.getByLabel("City", { exact: true }).inputValue(), "darkhan");
    await page.goBack();
    await page.waitForFunction(() => document.querySelectorAll(".location-directory__row").length === 2);
    assert.equal(await page.getByLabel("City", { exact: true }).inputValue(), "");
    await page.getByRole("button", { name: "Clear filters", exact: true }).click();
    await page.waitForFunction(() => document.querySelectorAll(".location-directory__row").length === 8);
    assert.equal(new URL(page.url()).searchParams.has("brand"), false);
    assert.equal(new URL(page.url()).searchParams.get("utm_source"), "partner");
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
});

test("direct location links use the same city keys in MN and EN and retain literal brand coverage", async () => {
  const context = await reviewContext();
  try {
    const page = await context.newPage();
    for (const locale of ["mn", "en"]) {
      await page.goto(`${BASE}/${locale}/locations/?city=darkhan&brand=maxus`);
      await page.waitForFunction(() => document.querySelectorAll(".location-directory__row").length === 1);
      assert.equal(await page.locator(".location-directory__row").getAttribute("id"), "darkhan");
      assert.equal(await page.locator("#location-brand").inputValue(), "maxus");
      assert.equal(await page.locator("#location-city").inputValue(), "darkhan");
    }
    await page.goto(`${BASE}/en/locations/?brand=unknown&city=unknown`);
    await page.locator(".location-directory[data-ready='true']").waitFor();
    assert.equal(await page.locator(".location-directory__row").count(), 8);
  } finally { await context.close(); }
});

test("location actions retain supplied phones, verified directions and honest search and hours labels", async () => {
  const context = await reviewContext();
  try {
    const page = await context.newPage();
    await page.goto(`${BASE}/en/locations/`);
    assert.equal(await page.locator("#jetour-c1 a[href='tel:+97670108855']").count(), 1);
    assert.equal(await page.locator("#chery-narny a[href='tel:+97672558855']").count(), 1);
    assert.equal(await page.locator("#erdenet a[href='tel:+97699096347']").count(), 1);
    await page.locator(".location-directory[data-ready='true']").waitFor();
    await page.locator('#erdenet .location-directory__toggle').click();
    assert.match(await page.locator('#erdenet address').innerText(), /Sain Electronics, Orkhon Mall/);
    assert.match(await page.locator('#erdenet .location-directory__map').innerText(), /Search map/);
    assert.equal(await page.locator('#erdenet .location-directory__hours dl').count(), 0);
    await page.locator("#jetour-c1 .location-directory__toggle").click();
    assert.match(await page.locator("#jetour-c1 .location-directory__hours").innerText(), /10:30 – 19:30/);
    assert.equal(await page.locator("#jetour-c1 .location-directory__map").getAttribute("href"), "https://maps.app.goo.gl/qh4YXME6ZKwLokRQ8");
    assert.match(await page.locator("#jetour-c1 .location-directory__map").innerText(), /Get directions/);
    await page.locator("#sansar .location-directory__toggle").click();
    assert.match(await page.locator("#sansar .location-directory__map").innerText(), /Get directions/);
    assert.match(await page.locator("#sansar").innerText(), /Call ahead for opening hours/);
    assert.equal(await page.locator("#sansar .location-directory__hours dl").count(), 0);
  } finally { await context.close(); }
});

test("map links open the showroom's own Google listing for every brand at a shared showroom", async () => {
  const context = await reviewContext();
  try {
    const page = await context.newPage();
    const listing = async selector => new URL(await page.locator(selector).first().getAttribute("href")).searchParams.get("query_place_id");
    for (const [brand, showroom, placeId] of [
      ["hongqi", "sansar", "ChIJs3bQAACTll0R2AGdd8s8tVk"],
      ["bestune", "sansar", "ChIJmYZUbQCTll0Rp61iEkxi5zg"],
      ["212", "dolgoon-nuur", "ChIJO1_oeQCTll0RdPMIYh2EVxk"],
      ["rely", "dolgoon-nuur", "ChIJO1_oeQCTll0RdPMIYh2EVxk"],
      ["riddara", "dolgoon-nuur", "ChIJMTR_IQCTll0RhE3Y3XJnnUk"],
    ]) {
      await page.goto(`${BASE}/mn/locations/?brand=${brand}`);
      await page.waitForFunction(() => document.querySelectorAll(".location-directory__row").length === 1);
      assert.equal(await listing(`#${showroom} .location-directory__map`), placeId, brand);
      await page.goto(`${BASE}/mn/contact/?brand=${brand}`);
      await page.locator("[data-enquiry-contact] a[href*='google.com/maps']").waitFor();
      assert.equal(await listing("[data-enquiry-contact] a[href*='google.com/maps']"), placeId, brand);
    }
    for (const [brand, placeId] of [["hongqi", "ChIJs3bQAACTll0R2AGdd8s8tVk"], ["rely", "ChIJO1_oeQCTll0RdPMIYh2EVxk"]]) {
      await page.goto(`${BASE}/mn/brands/${brand}/`);
      assert.equal(await listing("main a[href*='google.com/maps']"), placeId, brand);
    }
  } finally { await context.close(); }
});

test('Erdenet can be found by city in both languages without inferring which brands are on display', async () => {
  const page = await reviewPage();
  try {
    for (const locale of ['mn', 'en']) {
      await page.goto(`${BASE}/${locale}/locations/?city=erdenet`);
      await page.locator(".location-directory[data-ready='true']").waitFor();
      assert.equal(await page.locator('.location-directory__row').count(), 1);
      assert.equal(await page.locator('#erdenet a[href="tel:+97699096347"]').count(), 1);
      assert.equal(await page.locator('#erdenet .location-directory__brand-links a').count(), 0);
    }
  } finally { await page.close(); }
});

test("the phone directory starts with a full-width city field and compact dealer rows", async () => {
  const context = await reviewContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  try {
    const page = await context.newPage();
    for (const locale of ["mn", "en"]) {
      await page.goto(`${BASE}/${locale}/locations/#network-directory`);
      await page.locator(".location-directory[data-ready='true']").waitFor();
      const city = page.locator("#location-city");
      const brand = page.locator("#location-brand");
      assert.equal(await brand.isVisible(), false, locale);
      const cityBox = await city.boundingBox();
      const firstRow = await page.locator(".location-directory__toggle").first().boundingBox();
      assert.ok(cityBox && firstRow && Math.abs(cityBox.width - firstRow.width) <= 2, locale);
      assert.ok(firstRow.y - cityBox.y - cityBox.height <= 28, locale);
      assert.ok(firstRow.height >= 48 && firstRow.height <= 84, locale);
      await city.selectOption("darkhan");
      assert.equal(await page.locator(".location-directory__row").count(), 1);
      await page.locator(".location-directory__clear").click();
      assert.equal(await page.locator(".location-directory__row").count(), 8);
      await page.locator('.network-brands [data-brand="byd"]').click();
      assert.equal(await brand.isVisible(), true, locale);
      assert.equal(await brand.inputValue(), "byd", locale);
    }
  } finally { await context.close(); }
});

test("locations remain readable and keyboard operable across the approved widths", async () => {
  const context = await reviewContext();
  try {
    const page = await context.newPage();
    for (const width of [360, 390, 768, 1440, 1920]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(`${BASE}/mn/locations/`);
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0, `No overflow at ${width}px`);
      await page.locator(".location-directory[data-ready='true']").waitFor();
      for (const row of await page.locator(".location-directory__row").all()) {
        await row.locator(".location-directory__toggle").click();
        assert.equal(await row.locator(".location-directory__toggle").getAttribute("aria-expanded"), "true");
        for (const control of await row.locator(".location-directory__map, .location-directory__phone, .location-directory__toggle").all()) {
          const box = await control.boundingBox();
          assert.ok(box && box.height >= 48, `Touch target at ${width}px`);
        }
      }
      for (const control of await page.locator(".location-directory select:visible").all()) {
        const box = await control.boundingBox();
        assert.ok(box && box.height >= 48, `Select at ${width}px`);
      }
    }
    await page.locator("#location-brand").focus();
    await page.keyboard.press("Tab");
    assert.equal(await page.locator("#location-city").evaluate((element) => element === document.activeElement), true);
  } finally { await context.close(); }
});
