import { test } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const base = process.env.BASE_URL ?? "http://localhost:3300";
const names = ["T77", "T90", "T99", "B70", "NAT PRO"];

test("old Bestune detail URLs redirect to the matching model under Brands", async () => {
  for (const locale of ["en", "mn"]) {
    for (const model of ["t77", "t90", "t99", "b70", "nat"]) {
      const response = await fetch(`${base}/${locale}/brochures/models/bestune-${model}/?source=link`, { redirect: "manual" });
      assert.equal(response.status, 301);
      assert.equal(response.headers.get("location"), `/${locale}/brands/bestune/${model}/?source=link`);
      await response.body?.cancel();
    }
  }
});

test("the Bestune brand page lists every model with its photo, specs and links", async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe" });
  try {
    for (const [locale, width] of [["mn", 390], ["en", 320], ["en", 1440]]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
      await page.goto(`${base}/${locale}/brands/`, { waitUntil: "networkidle" });
      await page.locator(`[data-brand-directory] a[href="/${locale}/brands/bestune/"]`).click();
      await page.waitForURL(`**/${locale}/brands/bestune/`);
      assert.equal(await page.locator("h1").textContent(), "FAW BESTUNE");
      assert.equal(await page.locator('a[href="#bestune-models"]').count(), 1);
      const lineup = page.locator('[data-brand-catalogue="bestune"]');
      const cards = lineup.locator("[data-model]");
      assert.deepEqual(await cards.locator("h3").allTextContents(), names);
      assert.deepEqual(await cards.locator("p").allTextContents(), [
        "1.5T · 2WD · Luxury", "2.0T · FWD", "2.0T · FWD", "1.5T · FWD",
        locale === "mn" ? "54 кВт·ц · FWD" : "54 kWh · FWD",
      ]);
      // B70 and NAT PRO have no finished profile yet: their details action announces "coming soon".
      assert.deepEqual(await cards.locator("a[href]").evaluateAll(links => links.map(link => link.pathname)),
        ["t77", "t90", "t99", "b70", "nat"].flatMap(id => [
          ...(id === "b70" || id === "nat" ? [] : [`/${locale}/brands/bestune/${id}/`]),
          `/brochures/bestune-${id}/brochure.pdf`,
        ]));
      assert.equal(await cards.locator('a[target="_blank"]').count(), names.length);
      assert.equal(await cards.locator("img").count(), names.length);
      await cards.locator("img").evaluateAll(async images => {
        await Promise.all(images.map(img => {
          img.loading = "eager";
          return img.decode();
        }));
      });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      const rows = await cards.evaluateAll(items => new Set(items.map(card => card.getBoundingClientRect().top)).size);
      assert.equal(rows, width > 1100 ? 1 : 3);
      const unchanged = page.url();
      await cards.last().locator("button").click();
      await cards.last().getByRole("status").getByText(locale === "mn" ? "Тун удахгүй" : "Coming soon").waitFor();
      assert.equal(page.url(), unchanged);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      await page.close();
    }
  } finally {
    await browser.close();
  }
});

test("T77 opens from the showroom in both languages with local specifications and playable media", async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe" });
  try {
    for (const [locale, width] of [["mn", 320], ["en", 1440]]) {
      const page = await browser.newPage({ viewport: { width, height: 850 }, reducedMotion: "reduce" });
      await page.goto(`${base}/${locale}/brands/bestune/`);
      await page.locator('[data-model="bestune-t77"] a[href$="/brands/bestune/t77/"]').click();
      await page.waitForURL(`**/${locale}/brands/bestune/t77/`);
      const profile = page.locator("[data-bestune-t77]");
      assert.equal(await profile.getByRole("heading", { level: 1 }).textContent(), "FAW BESTUNE T77");
      const navigation = page.locator(width < 700 ? ".mobile-menu__nav" : ".site-nav");
      assert.equal(await navigation.locator('a[aria-current="page"]').getAttribute("href"), `/${locale}/brands/`);
      const otherLocale = locale === "en" ? "mn" : "en";
      assert.equal(await page.locator(`.site-header__inner > .lang-switch a[lang=${otherLocale}]`).getAttribute("href"),
        `/${otherLocale}/brands/bestune/t77/`);
      assert.equal(await profile.locator('nav a[aria-current="page"]').textContent(), "T77");
      assert.deepEqual(await profile.locator("#t77-specifications dd").allTextContents(), ["1.5T", "2WD", "Luxury"]);
      assert.equal(await profile.locator('#t77-specifications a[href="/brochures/bestune-t77/brochure.pdf"]').getAttribute("target"), "_blank");
      assert.equal(await profile.locator(".vehicle-pricing .button").getAttribute("href"), "#t77-enquiry");
      assert.equal(await profile.locator('.vehicle-pricing a[href="tel:+97672998855"]').count(), 1);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      const film = profile.locator("video");
      assert.equal(await film.getAttribute("poster"), "/bestune-t77/poster.webp");
      assert.equal(await film.evaluate(video => video.paused), true);
      const play = profile.getByRole("button", { name: locale === "mn" ? "Тоглуулах" : "Play video", exact: true });
      const pause = profile.getByRole("button", { name: locale === "mn" ? "Түр зогсоох" : "Pause video", exact: true });
      await play.click();
      await pause.waitFor();
      assert.equal(await film.evaluate(video => !video.paused && video.videoWidth === 1280), true);
      await pause.click();
      await play.waitFor();
      await profile.locator('a[href="#t77-specifications"]').click();
      assert.ok(page.url().endsWith("#t77-specifications"));
      assert.equal(await profile.locator("#t77-exterior figure").count(), 3);
      assert.equal(await profile.locator("#t77-interior figure").count(), 6);
      const related = profile.locator("#t77-related a[href]");
      assert.deepEqual(await related.locator("h3").allTextContents(), ["T90", "T99"]);
      assert.deepEqual(await related.evaluateAll(links => links.map(link => link.getAttribute("href"))),
        ["t90", "t99"].map(id => `/${locale}/brands/bestune/${id}/`));
      const b70 = profile.locator("#t77-related > div > div").filter({ has: page.getByRole("heading", { name: "B70", exact: true }) });
      await b70.locator("button").click();
      await b70.getByRole("status").getByText(locale === "mn" ? "Тун удахгүй" : "Coming soon").waitFor();
      assert.equal(await profile.locator("#t77-support li").count(), 3);
      assert.ok(await profile.locator("#t77-technology img").count());
      await profile.locator("details summary").click();
      assert.match(await profile.locator("details[open]").innerText(), /25,390/);
      assert.match(await profile.locator("details[open]").innerText(), /27,990/);
      assert.equal(await profile.locator("#t77-versions a[href$='.pdf']").count(), 2);
      assert.equal(await profile.locator("#t77-spain-specifications table tbody tr").count(), 5);
      const colors = profile.locator("#t77-colors");
      assert.equal(await colors.locator("button").count(), 4);
      await colors.getByRole("button", { name: "Quantum Red" }).click();
      assert.equal(await colors.locator("img").getAttribute("src"), "/bestune-t77/reference/red.webp");
      await colors.locator("img").evaluate(img => img.decode());
      const gallery = profile.locator("#t77-gallery");
      assert.equal(await gallery.locator("li img").count(), 14);
      await gallery.locator("li button").first().click();
      const dialog = gallery.getByRole("dialog");
      assert.equal(await dialog.isVisible(), true);
      await page.keyboard.press("ArrowRight");
      assert.equal(await dialog.locator("img").getAttribute("src"), "/bestune-t77/reference/gallery-2.webp");
      await page.keyboard.press("Escape");
      assert.equal(await dialog.isVisible(), false);
      const form = profile.locator("#t77-enquiry form");
      assert.equal(await form.locator('input[name="lastName"], input[name="email"], input[name="city"]').count(), 0);
      assert.deepEqual(await form.locator('input[name="name"], input[name="phone"]').evaluateAll(fields =>
        fields.map(field => {
          const style = getComputedStyle(field);
          return [style.borderTopWidth, style.borderBottomWidth];
        })), [["0px", "1px"], ["0px", "1px"]]);
      if (locale === "en") {
        const requests = [];
        await page.route("**/functions/v1/submit-feedback", async route => {
          requests.push(route.request().postDataJSON());
          await route.fulfill({ status: 201, json: { id: "t77-browser-test" } });
        });
        await form.getByLabel("Get a quote", { exact: true }).check();
        await form.getByLabel("Test drive", { exact: true }).check();
        await form.locator('input[name="name"]').fill("Synthetic Request");
        await form.locator('input[name="phone"]').fill("70000000");
        await form.locator('input[name="consent"]').check();
        await form.getByRole("button", { name: "Send enquiry" }).click();
        await form.getByRole("status").waitFor();
        assert.equal(requests.length, 1);
        assert.equal(requests[0].showroom, "sansar");
        assert.equal(requests[0].name, "Synthetic Request");
        assert.equal(requests[0].phone, "+97670000000");
        assert.equal(requests[0].message, "BESTUNE T77\nGet a quote, Test drive");
      }
      await page.close();
    }
  } finally {
    await browser.close();
  }
});

test("T90 uses the Mongolian T90 specifications in both layouts and routes a test-drive enquiry", async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe" });
  try {
    for (const [locale, width] of [["mn", 320], ["en", 1440]]) {
      const page = await browser.newPage({ viewport: { width, height: 850 }, reducedMotion: "reduce" });
      await page.goto(`${base}/${locale}/brands/bestune/`);
      await page.locator('[data-model="bestune-t90"] a[href$="/brands/bestune/t90/"]').click();
      await page.waitForURL(`**/${locale}/brands/bestune/t90/`);
      const profile = page.locator("[data-bestune-t90]");
      assert.equal(await profile.getByRole("heading", { level: 1 }).textContent(), "FAW BESTUNE T90");
      assert.equal(await profile.locator('nav a[aria-current="page"]').textContent(), "T90");
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      const hero = profile.locator('img[src="/bestune-t90/hero.webp"]');
      await hero.evaluate(img => img.decode());
      const specs = profile.locator("#t90-specs");
      assert.match(await specs.locator("dl").first().innerText(), /560\s*(л|L)/);
      assert.match(await specs.locator("dl").last().innerText(), /380\s*(Н·м|Nm)/);
      assert.match(await specs.locator("dl").last().innerText(), /8 AT/);
      assert.deepEqual(await specs.locator("thead th").allTextContents(),
        [locale === "mn" ? "Тоноглол" : "Equipment", "Luxury", "Honorable"]);
      assert.equal(await specs.getByRole("link", { name: locale === "mn" ? "Брошур үзэх" : "View brochure" }).getAttribute("href"),
        "/brochures/bestune-t90/brochure.pdf");
      assert.equal(await specs.locator("details").getAttribute("open"), null);
      await specs.locator("summary").click();
      assert.match(await specs.locator("details").innerText(), /585/);
      const gallery = profile.locator("#t90-gallery");
      assert.equal(await gallery.locator("li img").count(), 8);
      await gallery.locator("li button").first().click();
      const dialog = gallery.getByRole("dialog");
      assert.ok(await dialog.isVisible());
      await page.keyboard.press("ArrowRight");
      assert.equal(await dialog.locator("img").getAttribute("src"), "/bestune-t90/exterior-4.webp");
      await page.keyboard.press("Escape");
      assert.equal(await dialog.isVisible(), false);
      if (locale === "en") {
        const requests = [];
        await page.route("**/functions/v1/submit-feedback", async route => {
          requests.push(route.request().postDataJSON());
          await route.fulfill({ status: 201, json: { id: "t90-browser-test" } });
        });
        const form = profile.locator("#t90-enquiry form");
        await form.getByLabel("Test drive", { exact: true }).check();
        await form.locator('input[name="name"]').fill("Synthetic Request");
        await form.locator('input[name="phone"]').fill("70000000");
        await form.locator('input[name="consent"]').check();
        await form.getByRole("button", { name: "Send enquiry" }).click();
        await form.getByRole("status").waitFor();
        assert.equal(requests.length, 1);
        assert.equal(requests[0].showroom, "sansar");
        assert.equal(requests[0].message, "BESTUNE T90\nTest drive");
      }
      await page.close();
    }
  } finally {
    await browser.close();
  }
});
