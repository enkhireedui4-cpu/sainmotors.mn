import { test } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const base = process.env.BASE_URL ?? "http://localhost:3300";
const names = ["T77", "T90", "T99", "B70", "NAT PRO"];

test("NAT PRO uses the Bestune model layout with local EV specs and all five listing photos", async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe" });
  try {
    for (const [locale, width] of [["mn", 320], ["en", 1440]]) {
      const page = await browser.newPage({ viewport: { width, height: 850 }, reducedMotion: "reduce" });
      await page.goto(`${base}/${locale}/brands/bestune/nat/`);
      const profile = page.locator("[data-bestune-nat]");
      assert.equal(await profile.getByRole("heading", { level: 1, name: "FAW BESTUNE NAT PRO" }).count(), 1);
      assert.equal(await profile.locator('nav a[aria-current="page"]').innerText(), "NAT PRO");
      const hero = profile.locator('img[src="/bestune-nat/photo-1.webp"]').first();
      const bounds = await hero.boundingBox();
      assert.ok(bounds && bounds.width > width * .6 && Math.abs(bounds.x + bounds.width - width) < 1);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      const specs = profile.locator("#nat-specs");
      assert.match(await specs.innerText(), /54\s*(кВт·ц|kWh)/);
      assert.match(await specs.innerText(), /425\s*(км|km)/);
      assert.match(await specs.innerText(), /120\s*(кВт|kW)/);
      assert.match(await specs.innerText(), /20–80%/);
      assert.equal(await specs.locator('a[href="/brochures/bestune-nat/brochure.pdf"]').count(), 1);
      assert.doesNotMatch(await profile.innerText(), /Rwf|Kigali|23,000,000/);
      const gallery = profile.locator("#nat-gallery");
      assert.deepEqual(await gallery.locator("li img").evaluateAll(async images => {
        await Promise.all(images.map(img => { img.loading = "eager"; return img.decode(); }));
        return images.map(img => [img.getAttribute("src"), img.naturalWidth]);
      }), [1, 2, 3, 4, 5].map(index => [`/bestune-nat/photo-${index}.webp`, 1080]));
      await gallery.locator("li button").last().click();
      const dialog = gallery.getByRole("dialog");
      assert.ok(await dialog.isVisible());
      assert.equal(await dialog.locator("img").getAttribute("src"), "/bestune-nat/photo-5.webp");
      await page.keyboard.press("Escape");
      assert.equal(await dialog.isVisible(), false);
      assert.equal(await profile.locator('#nat-enquiry a[href="tel:+97672998855"]').count(), 1);
      await page.close();
    }
  } finally {
    await browser.close();
  }
});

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
    for (const [locale, width, expectedRows] of [
      ["mn", 390, 5], ["en", 320, 5], ["en", 560, 5], ["mn", 768, 3], ["mn", 900, 3], ["en", 900, 3], ["en", 1440, 2],
    ]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
      await page.goto(`${base}/${locale}/brands/`, { waitUntil: "networkidle" });
      await page.locator(`[data-brand-directory] a[href="/${locale}/brands/bestune/"]`).click();
      await page.waitForURL(`**/${locale}/brands/bestune/`);
      const hero = page.getByRole("region", { name: /^FAW BESTUNE/ });
      const browse = hero.locator('a[href="#bestune-models"]');
      const showroom = hero.locator(`a[href="/${locale}/locations/?brand=bestune#sansar"]`);
      assert.equal(await hero.getByRole("heading", { level: 1, name: /^FAW BESTUNE/ }).count(), 1);
      const nav = page.getByRole("navigation", { name: locale === "mn" ? "BESTUNE загварууд" : "BESTUNE models" });
      assert.deepEqual(await nav.getByRole("list").getByRole("link").allTextContents(), names);
      assert.equal(await nav.getByRole("list").locator('[aria-current="page"]').count(), 0);
      assert.equal(await hero.getByRole("link", { name: /BESTUNE T99/ }).getAttribute("href"), `/${locale}/brands/bestune/t99/`);
      assert.equal(await showroom.count(), 1);
      const photo = await hero.getByRole("img").boundingBox();
      const headline = await hero.getByRole("heading", { level: 1 }).boundingBox();
      assert.ok(photo && headline && Math.abs(photo.x + photo.width - width) < 1);
      assert.ok(width < 800 ? photo.x === 0 && photo.y < headline.y : photo.x > headline.x && photo.y < headline.y);
      if (width >= 900) {
        await page.evaluate(() => document.fonts.ready);
        const browseBounds = await browse.boundingBox();
        const showroomBounds = await showroom.boundingBox();
        assert.ok(browseBounds && showroomBounds && browseBounds.y === showroomBounds.y,
          `Hero actions should share a row at ${width}px in ${locale}`);
      }
      await browse.focus();
      await page.keyboard.press("Enter");
      await page.waitForURL("**/#bestune-models");
      assert.equal(await page.evaluate(() => document.activeElement.id), "bestune-models");
      const lineup = page.locator('[data-brand-catalogue="bestune"]');
      assert.equal(await lineup.getByRole("heading", { level: 2, name: locale === "mn" ? "BESTUNE загварууд" : "The BESTUNE range" }).count(), 1);
      const cards = lineup.locator("[data-model]");
      assert.deepEqual(await cards.locator("h3").allTextContents(), names);
      assert.deepEqual(await cards.locator(".brochure-card__details p").allTextContents(), [
        "Luxury", "1.5T · 2WD", "2.0T · FWD", "2.0T · FWD", "1.5T · FWD",
        locale === "mn" ? "54 кВт·ц · FWD" : "54 kWh · FWD",
      ]);
      assert.deepEqual(await cards.locator("a[href]").evaluateAll(links => links.map(link => link.pathname)),
        ["t77", "t90", "t99", "b70", "nat"].flatMap(id => [
          `/${locale}/brands/bestune/${id}/`,
          `/brochures/bestune-${id}/brochure.pdf`,
        ]));
      assert.equal(await cards.locator('a[target="_blank"]').count(), names.length);
      assert.ok(await cards.locator(".brochure-card__cta, .brochure-card__pdf").evaluateAll(actions =>
        actions.every(action => action.getBoundingClientRect().height >= 48)));
      assert.equal(await cards.locator("img").count(), names.length);
      assert.ok(await cards.locator(".brochure-card__media").evaluateAll(elements => elements.every(element => {
        const { width, height } = element.getBoundingClientRect();
        return Math.abs(width * 9 / 16 - height) < 1;
      })));
      await cards.locator("img").evaluateAll(async images => {
        await Promise.all(images.map(img => {
          img.loading = "eager";
          return img.decode();
        }));
      });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      const rows = await cards.evaluateAll(items => new Set(items.map(card => card.getBoundingClientRect().top)).size);
      assert.equal(rows, expectedRows);
      if (width === 1440) {
        const imageBounds = await cards.first().locator("img").boundingBox();
        assert.ok(imageBounds);
        await page.mouse.click(imageBounds.x + imageBounds.width / 2, imageBounds.y + imageBounds.height / 2);
        await page.waitForURL(`**/${locale}/brands/bestune/t77/`);
      }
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
      assert.equal(await profile.getByRole("heading", { level: 1, name: "FAW BESTUNE T77" }).count(), 1);
      const navigation = page.locator(width < 700 ? ".mobile-menu__nav" : ".site-nav");
      assert.equal(await navigation.locator('a[aria-current="page"]').getAttribute("href"), `/${locale}/brands/`);
      const otherLocale = locale === "en" ? "mn" : "en";
      assert.equal(await page.locator(`.site-header__inner > .lang-switch a[lang=${otherLocale}]`).getAttribute("href"),
        `/${otherLocale}/brands/bestune/t77/`);
      assert.equal(await profile.locator('nav a[aria-current="page"]').textContent(), "T77");
      assert.deepEqual(await profile.locator("#t77-specifications dd").allTextContents(), ["1.5T", "2WD", "Luxury"]);
      assert.equal(await profile.locator('#t77-specifications a[href="/brochures/bestune-t77/brochure.pdf"]').getAttribute("target"), "_blank");
      assert.equal(await profile.locator(".vehicle-pricing .button").getAttribute("href"), "#t77-enquiry-quote");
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
      await profile.locator('nav a[href="#t77-specifications"]').click();
      assert.ok(page.url().endsWith("#t77-specifications"));
      assert.equal(await profile.locator("#t77-exterior figure").count(), 3);
      assert.equal(await profile.locator("#t77-interior figure").count(), 6);
      const related = profile.locator("#t77-related .brochure-card__main");
      assert.deepEqual(await related.locator("h3").allTextContents(), ["T90", "T99", "B70"]);
      assert.deepEqual(await related.evaluateAll(links => links.map(link => link.getAttribute("href"))),
        ["t90", "t99", "b70"].map(id => `/${locale}/brands/bestune/${id}/`));
      assert.equal(await profile.locator("#t77-support li").count(), 3);
      assert.ok(await profile.locator("#t77-technology img").count());
      // Foreign-market prices, versions and specifications are not shown.
      assert.equal(await profile.locator("#t77-versions, #t77-spain-specifications").count(), 0);
      assert.doesNotMatch(await profile.innerText(), /Испани|Spain|Kngloo/);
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
      assert.equal(await profile.getByRole("heading", { level: 1, name: "FAW BESTUNE T90" }).count(), 1);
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
      assert.equal(await specs.locator("details").count(), 0);
      assert.doesNotMatch(await profile.innerText(), /Итали|Italian|FAWCAR/);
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

test("B70 opens in both languages with local YX and ZX equipment and interactive media", async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe" });
  try {
    for (const [locale, width] of [["mn", 320], ["en", 1440]]) {
      const page = await browser.newPage({ viewport: { width, height: 850 }, reducedMotion: "reduce" });
      await page.goto(`${base}/${locale}/brands/bestune/`);
      await page.locator(`[data-model="bestune-b70"] a[href="/${locale}/brands/bestune/b70/"]`).click();
      await page.waitForURL(`**/${locale}/brands/bestune/b70/`);
      const profile = page.locator("[data-bestune-b70]");
      assert.equal(await profile.getByRole("heading", { level: 1 }).textContent(), "FAW BESTUNE B70");
      assert.equal(await profile.locator('nav a[aria-current="page"]').textContent(), "B70");
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      const otherLocale = locale === "en" ? "mn" : "en";
      assert.equal(await page.locator(`.site-header__inner > .lang-switch a[lang=${otherLocale}]`).getAttribute("href"),
        `/${otherLocale}/brands/bestune/b70/`);
      const film = profile.locator("video");
      assert.equal(await film.getAttribute("poster"), "/bestune-b70/hero.webp");
      assert.equal(await film.evaluate(video => video.paused), true);
      const bounds = await film.boundingBox();
      assert.ok(bounds && bounds.width > width * .6 && Math.abs(bounds.x + bounds.width - width) < 1);
      const play = profile.getByRole("button", { name: locale === "mn" ? "Тоглуулах" : "Play video", exact: true });
      await play.click();
      const pause = profile.getByRole("button", { name: locale === "mn" ? "Түр зогсоох" : "Pause video", exact: true });
      await pause.waitFor();
      assert.ok(await film.evaluate(video => video.videoWidth >= 1280 && !video.paused));
      await pause.click();
      await play.waitFor();
      const specs = profile.locator("#b70-specs");
      assert.match(await specs.innerText(), /455\s*(л|L)/);
      assert.match(await specs.innerText(), /258\s*(Н·м|Nm)/);
      assert.deepEqual(await specs.locator("thead th").allTextContents(), [locale === "mn" ? "Тоноглол" : "Equipment", "YX", "ZX"]);
      assert.deepEqual(await specs.getByRole("row", { name: /360°/ }).locator("td").allTextContents(),
        ["—", locale === "mn" ? "Бий" : "Included"]);
      assert.equal(await specs.locator('a[href="/brochures/bestune-b70/brochure.pdf"]').count(), 1);
      assert.doesNotMatch(await profile.innerText(), /€|₮|Kngloo/);

      await profile.locator('nav a[href="#b70-colours"]').click();
      const colours = profile.locator("#b70-colours");
      const red = colours.getByRole("button", { name: locale === "mn" ? "Улаан" : "Quantum Red" });
      await red.click();
      assert.equal(await red.getAttribute("aria-pressed"), "true");
      assert.equal(await colours.locator("img").getAttribute("src"), "/bestune-b70/colour-red.webp");
      assert.ok(await colours.locator("img").evaluate(async img => { await img.decode(); return img.naturalWidth >= 1600; }));

      const gallery = profile.locator("#b70-gallery");
      await gallery.locator("li button").first().click();
      const dialog = gallery.getByRole("dialog");
      assert.ok(await dialog.isVisible());
      await page.keyboard.press("ArrowRight");
      assert.equal(await dialog.locator("img").getAttribute("src"), "/bestune-b70/rear.webp");
      await page.keyboard.press("Escape");
      assert.equal(await dialog.isVisible(), false);

      assert.equal(await profile.locator('#b70-enquiry a[href="tel:+97672998855"]').count(), 1);
      if (locale === "en") {
        const requests = [];
        await page.route("**/functions/v1/submit-feedback", async route => {
          requests.push(route.request().postDataJSON());
          await route.fulfill({ status: 201, json: { id: "b70-browser-test" } });
        });
        const form = profile.locator("#b70-enquiry form");
        await form.getByLabel("Test drive", { exact: true }).check();
        await form.locator('input[name="name"]').fill("Synthetic Request");
        await form.locator('input[name="phone"]').fill("70000000");
        await form.locator('input[name="consent"]').check();
        await form.getByRole("button", { name: "Send enquiry" }).click();
        await form.getByRole("status").waitFor();
        assert.equal(requests.length, 1);
        assert.equal(requests[0].showroom, "sansar");
        assert.equal(requests[0].message, "BESTUNE B70\nTest drive");
      }
      await page.close();
    }
  } finally {
    await browser.close();
  }
});
