import { test } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const base = process.env.BASE_URL ?? "http://localhost:3300";
const catalogues = ["soueast", "riddara", "aito", "212", "bestune", "maxus"];

test("the brand directory links to internal catalogues and preserves the two official websites", async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe" });
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    for (const [locale, homeLabel] of [["mn", "Бүх брэнд харах"], ["en", "View all brands"]]) {
      await page.goto(`${base}/${locale}/`);
      assert.equal(await page.getByRole("link", { name: homeLabel, exact: true }).getAttribute("href", { timeout: 3000 }), `/${locale}/brands/`);
      await page.goto(`${base}/${locale}/brands/`);
      const links = await page.locator("[data-brand-directory] a[href]").evaluateAll(nodes => nodes.map(node => node.getAttribute("href")));
      assert.deepEqual(links.sort(), [
        "https://jetour.mn/", "https://chery.mn/", ...["rely", "byd", "hongqi", ...catalogues].map(slug => `/${locale}/brands/${slug}/`),
      ].sort());
    }
  } finally { await context.close(); await browser.close(); }
});

test("all eleven logo-led brand introductions fit a 320 px phone", async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe" });
  try {
    const page = await browser.newPage({ viewport: { width: 320, height: 760 } });
    for (const locale of ["mn", "en"]) {
      await page.goto(`${base}/${locale}/brands/?q=obsolete&category=pickup`);
      const section = page.locator(".brand-directory__content");
      assert.equal(await section.locator("input, fieldset, [role='status']").count(), 0, locale);
      const catalogue = section.locator("[data-brand-directory]");
      const cards = await catalogue.locator("li").all();
      assert.equal(cards.length, 11, locale);
      for (const card of cards) {
        assert.equal(await card.locator("img").count(), 1);
        assert.equal(await card.isVisible(), true);
        assert.equal(await card.getByRole("heading", { level: 2 }).isVisible(), true);
        assert.ok((await card.locator("p").innerText()).length > 60);
      }
      const details = locale === "mn" ? "Загварууд үзэх" : "View models";
      const profile = catalogue.locator(`a[href="/${locale}/brands/hongqi/"] .discovery-card__action`);
      assert.equal(await profile.textContent(), locale === "mn" ? "Брэндтэй танилцах" : "Explore the brand");
      assert.equal(await catalogue.locator('a[href^="/"]:not([href$="/hongqi/"]) .discovery-card__action').filter({ hasText: details }).count(), 8);
      assert.equal(await catalogue.locator("li:not(:has(a, button))").count(), 0, locale);
      const marks = await catalogue.locator(".wordmark-crop").evaluateAll(nodes => nodes.map(node => ({
        height: node.getBoundingClientRect().height,
        cropped: parseFloat(getComputedStyle(node.querySelector("img")).left) < 0,
        brand: node.closest("li").querySelector("h2").textContent,
      })));
      assert.equal(marks.length, 11);
      assert.ok(marks.every(mark => mark.height > 0 && Math.abs(mark.height - marks[0].height) < 1), locale);
      assert.deepEqual(marks.filter(mark => mark.cropped).map(mark => mark.brand).sort(), ["FAW BESTUNE", "FAW HONGQI", "MAXUS"]);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, locale);
    }
  } finally { await browser.close(); }
});

test("old external addresses redirect and internal brand pages resolve", async () => {
  for (const locale of ["mn", "en"]) {
    for (const slug of ["jetour", "chery"]) for (const suffix of ["", "/", "/index.html", "/old-model/?from=bookmark"]) {
      const response = await fetch(`${base}/${locale}/brands/${slug}${suffix}`, { redirect: "manual" });
      assert.ok([301, 308].includes(response.status), `${locale}/${slug}${suffix}: ${response.status}`);
      assert.equal(response.headers.get("location"), `https://${slug}.mn/${suffix.includes("?") ? "?from=bookmark" : ""}`);
      await response.body?.cancel();
    }
    const hongqi = await fetch(`${base}/${locale}/brands/hongqi/`);
    assert.equal(hongqi.status, 200);
    assert.match(await hongqi.text(), /data-hongqi-profile/);
    for (const slug of catalogues) {
      const response = await fetch(`${base}/${locale}/brands/${slug}/`);
      assert.equal(response.status, 200, slug);
      assert.match(await response.text(), new RegExp('data-brand-catalogue="' + slug + '"'));
    }
    const rely = await fetch(`${base}/${locale}/brands/rely/`);
    assert.equal(rely.status, 200);
    assert.match(await rely.text(), /RELY R8/);
    const byd = await fetch(`${base}/${locale}/brands/byd/`);
    assert.equal(byd.status, 200);
    assert.match(await byd.text(), /SEALION 6/);
  }
  for (const route of ["/mn/brands/jetourish/", "/en/brands/unknown/"]) {
    const response = await fetch(base + route, { redirect: "manual" });
    assert.equal(response.status, 404);
    await response.body?.cancel();
  }
  const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
  assert.doesNotMatch(sitemap, /\/brands\/(?:jetour|chery)\//);
  for (const locale of ["mn", "en"]) assert.ok(sitemap.includes(`/${locale}/brands/hongqi/`));
  for (const locale of ["mn", "en"]) for (const slug of catalogues) assert.ok(sitemap.includes(`/${locale}/brands/${slug}/`));
  assert.match(sitemap, /\/mn\/brands\/byd\//);
  assert.match(sitemap, /\/en\/brands\/byd\//);
});

test("all brand entry points expose official destinations before JavaScript loads", async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe" });
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    for (const locale of ["mn", "en"]) for (const path of ["", "brands/", "about/", "locations/", "brands/rely/"]) {
      await page.goto(`${base}/${locale}/${path}`);
      assert.equal(await page.locator('a[href*="/brands/jetour"], a[href*="/brands/chery"]').count(), 0, `${locale}/${path}`);
      assert.ok(await page.locator(`a[href="/${locale}/brands/hongqi/"]`).count() > 0, `${locale}/${path}`);
      if (path !== "brands/") for (const slug of catalogues) {
        assert.equal(await page.locator(`a[href*="/brands/${slug}/"]`).count(), 0, `${locale}/${path}: ${slug}`);
      }
      for (const slug of ["jetour", "chery"]) {
        // The company timeline contains a JETOUR milestone, but no CHERY milestone.
        if (path === "about/" && slug === "chery") continue;
        assert.ok(await page.locator(`a[href="https://${slug}.mn/"]`).count() > 0, `${locale}/${path}: ${slug}`);
      }
    }
  } finally { await context.close(); await browser.close(); }
});

test("brand catalogues lead to localized model details and back to the brand", async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe" });
  try {
    for (const [locale, width] of [["mn", 360], ["en", 1440]]) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      const directory = `${base}/${locale}/brands/`;
      await page.goto(directory, { waitUntil: "networkidle" });
      await page.locator(`[data-brand-directory] a[href="/${locale}/brands/soueast/"]`).click();
      await page.waitForURL(directory + "soueast/");
      const lineup = page.locator('[data-brand-catalogue="soueast"]');
      assert.deepEqual(await lineup.locator(".brochure-card h3").allTextContents(), ["S06", "S07", "S08"]);
      assert.equal(await lineup.locator(".brochure-card img").count(), 3);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      const card = lineup.locator(".brochure-card").filter({ has: page.getByRole("heading", { name: "S06", exact: true }) });
      assert.equal(await card.locator('a[href="/brochures/soueast-s06/brochure.pdf"][target="_blank"]').count(), 1);
      // S06 has no finished model profile yet, so "view model" announces it instead of navigating.
      const unchanged = page.url();
      await card.locator("button.brochure-model-link").click();
      await card.getByRole("status").getByText(locale === "mn" ? "Тун удахгүй" : "Coming soon").waitFor();
      assert.equal(page.url(), unchanged);
      const model = `/${locale}/brochures/models/soueast-s06/`;
      await page.goto(base + model);
      assert.equal(await page.locator("h1").textContent(), "SOUEAST S06");
      assert.deepEqual(await page.locator(".brochure-model__specs dd").allTextContents(), ["1.5T", "FWD"]);
      const other = locale === "mn" ? "en" : "mn";
      assert.equal(await page.locator(`.site-header__inner > .lang-switch a[lang=${other}]`).getAttribute("href"), `/${other}/brochures/models/soueast-s06/`);
      const back = page.locator(`.page-band__crumbs a[href="/${locale}/brands/soueast/"]`);
      await back.click();
      await page.waitForURL(directory + "soueast/");
      await page.close();
    }
  } finally { await browser.close(); }
});
