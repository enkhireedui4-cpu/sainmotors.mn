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
      for (const slug of catalogues) {
        assert.equal(await page.locator(`a[href="/${locale}/brochures/?brand=${slug}#catalog"]`).count(), 0, `${locale}/${path}: ${slug}`);
        if (path !== "locations/") {
          assert.ok(await page.locator(`a[href="/${locale}/brands/${slug}/"]`).count() > 0, `${locale}/${path}: ${slug}`);
        }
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
      assert.equal(await card.locator(`a[href="/${locale}/brochures/soueast-s06/"][target="_blank"]`).count(), 1);
      const model = `/${locale}/brands/soueast/s06/`;
      await card.locator("a.brochure-model-link").click();
      await page.waitForURL(base + model);
      assert.equal(await page.getByRole("heading", { level: 1, name: "SOUEAST S06" }).count(), 1);
      assert.match(await page.locator('#soueast-s06-specifications').innerText(), /1\.5T/);
      const other = locale === "mn" ? "en" : "mn";
      assert.equal(await page.locator(`.site-header__inner > .lang-switch a[lang=${other}]`).getAttribute("href"), `/${other}/brands/soueast/s06/`);
      const back = page.locator(`article[data-model="soueast-s06"] header a[href="/${locale}/brands/soueast/"]`);
      await back.click();
      await page.waitForURL(directory + "soueast/");
      await page.close();
    }
  } finally { await browser.close(); }
});

test("AITO uses its own hero and links the full lineup and Sansar showroom in both languages", async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe" });
  try {
    for (const [locale, width] of [["mn", 390], ["en", 1440]]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
      const path = "/" + locale + "/brands/aito/";
      await page.goto(base + path);
      const navigation = page.getByRole("navigation", { name: locale === "mn" ? "AITO загварууд" : "AITO models", exact: true });
      for (const model of ["5", "7", "9"]) {
        assert.equal(await navigation.getByRole("link", { name: "AITO " + model, exact: true }).getAttribute("href", { timeout: 3500 }), path + model + "/");
      }
      const hero = page.locator('section[aria-labelledby="aito-brand-title"]');
      await hero.locator("img").evaluate(image => image.decode());
      assert.match(await hero.locator("img").evaluate(image => image.currentSrc), /brand-aito-m9-\d+\.webp$/);
      const feature = hero.getByRole("link", { name: /AITO 9/ });
      assert.equal(await feature.getAttribute("href"), path + "9/");
      const showroom = hero.getByRole("link", { name: locale === "mn" ? "Сансар шоурум" : "Sansar showroom" });
      assert.equal(await showroom.getAttribute("href"), "/" + locale + "/locations/?brand=aito#sansar");
      await hero.getByRole("link", { name: locale === "mn" ? "Загварууд үзэх" : "Explore models" }).press("Enter");
      await page.waitForURL(base + path + "#brand-models");
      assert.equal(await page.evaluate(() => document.activeElement.id), "brand-models");
      assert.deepEqual(await page.locator("#brand-models .brochure-card h3").allTextContents(), ["AITO 5", "AITO 7", "AITO 9"]);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      await page.close();
    }
  } finally { await browser.close(); }
});

test("MAXUS, SOUEAST, 212 and RIDDARA use sourced brand heroes and responsive model lists", async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe" });
  const brands = [
    { slug: "maxus", photo: "brand-maxus", showroom: "darkhan", cards: 5, images: 4 },
    { slug: "soueast", photo: "brand-soueast-s08-city", showroom: "jetour-c1", cards: 3, images: 3 },
    { slug: "212", film: "/video/hero/212-brand.mp4", showroom: "dolgoon-nuur", cards: 4, images: 4 },
    { slug: "riddara", photo: "brand-riddara-rd6", showroom: "dolgoon-nuur", cards: 3, images: 3 },
  ];
  try {
    for (const [locale, width] of [["mn", 320], ["en", 1440]]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
      for (const brand of brands) {
        const path = `${base}/${locale}/brands/${brand.slug}/`;
        assert.equal((await page.goto(path)).status(), 200);
        const hero = page.locator(`section[aria-labelledby="${brand.slug}-brand-title"]`);
        assert.equal(await hero.getByRole("heading", { level: 1 }).count(), 1);
        if (brand.film) {
          assert.equal(await hero.locator("video").getAttribute("src"), brand.film);
          assert.equal(await hero.evaluate(section => getComputedStyle(section.firstElementChild, "::after").display), "none");
        } else {
          assert.match(await hero.locator("img").evaluate(async img => { await img.decode(); return img.currentSrc; }),
            new RegExp(`${brand.photo}-[0-9]+\\.webp$`));
        }
        const showroom = `/${locale}/locations/?brand=${brand.slug}#${brand.showroom}`;
        assert.equal(await hero.locator(`a[href="${showroom}"]`).count(), 1);
        const nav = page.locator(`nav[data-brand-range="${brand.slug}"]`);
        assert.equal(await nav.locator("li a").count(), brand.cards);
        assert.ok(await nav.locator("li a").evaluateAll(links => links.every(link => link.offsetHeight >= 48)));
        await hero.locator('a[href="#brand-models"]').press("Enter");
        await page.waitForURL(path + "#brand-models");
        assert.equal(await page.evaluate(() => document.activeElement.id), "brand-models");
        const lineup = page.locator("#brand-models");
        assert.equal(await lineup.locator(".brochure-card").count(), brand.cards);
        assert.equal(await lineup.locator(".brochure-card img").count(), brand.images);
        const modelPaths = await lineup.locator(".brochure-card").evaluateAll(cards =>
          cards.map(card => [card.dataset.model, card.querySelector(".brochure-model-link")?.getAttribute("href"),
            card.querySelector("img")?.getAttribute("src")]));
        assert.equal(modelPaths.length, brand.cards);
        for (const [id, href] of modelPaths) {
          if (brand.slug === "212") {
            const modelPath = id === "212-full" ? "longwind/?trim=full" : id.slice("212-".length) + "/";
            assert.equal(href, `/${locale}/brands/212/${modelPath}`);
            continue;
          }
          assert.equal(href, ["soueast", "riddara"].includes(brand.slug)
            ? `/${locale}/brands/${brand.slug}/${id.slice(brand.slug.length + 1)}/`
            : `/${locale}/brochures/models/${id}/`);
        }
        assert.ok(await lineup.locator(".brochure-grid").evaluateAll(grids =>
          grids.every(grid => grid.querySelectorAll("img").length === 0 || grid.querySelectorAll("img").length === grid.children.length)));
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
        if (brand.slug === "maxus") {
          for (const id of ["maxus-s80", "maxus-c300"]) {
            const card = lineup.locator(`[data-model="${id}"]`);
            await card.scrollIntoViewIfNeeded();
            assert.equal(await card.locator("img").evaluate(async img => { await img.decode(); return img.getAttribute("src"); }),
              `/brochure-vehicles/model-photos/${id}.webp`);
            assert.equal(await card.locator(`a[href="/${locale}/brochures/${id}/"]`).count(), 1);
          }
        }
        for (const [id, href, photo] of modelPaths) {
          const destination = base + href;
          const wasLinked = nav.locator(`li a[href="${href}"]`);
          assert.equal(await wasLinked.count(), 1);
          await lineup.locator(`[data-model="${id}"] .brochure-model-link`).press("Enter");
          await page.waitForURL(destination);
          assert.equal(await page.locator("main h1").count(), 1);
          if (brand.slug === "212") {
            const profile = page.locator("article[data-212-model]");
            assert.equal(await profile.locator(`nav a[href="/${locale}/brands/212/"]`).count(), 1);
            assert.equal(await profile.locator(`a[href="${showroom}"]`).count(), 2);
            assert.equal(await profile.locator(`section[id$="-specifications"] a[href^="/${locale}/brochures/"][target="_blank"]`).count(), 1);
            await page.goto(path + "#brand-models");
            continue;
          }
          if (brand.slug === "soueast") {
            const profile = page.locator(`article[data-model="${id}"]`);
            assert.equal(await profile.locator(`header a[href="${showroom}"]`).count(), 1);
            assert.equal(await profile.locator(`header a[href="/${locale}/brands/soueast/"]`).count(), 1);
            assert.ok(await profile.locator(`a[href="/${locale}/brochures/${id}/"][target="_blank"]`).count());
            await page.goto(path + "#brand-models");
            continue;
          }
          if (brand.slug === "riddara") {
            const profile = page.locator(`article[data-model="${id}"]`);
            assert.equal(await profile.locator(`header a[href="/${locale}/brands/riddara/"]`).count(), 1);
            assert.equal(await profile.locator(`a[href="${showroom}"]`).count(), 1);
            assert.equal(await profile.locator(`a[href="/${locale}/brochures/${id}/"][target="_blank"]`).count(), 1);
            await page.goto(path + "#brand-models");
            continue;
          }
          const summary = page.locator(".brochure-model");
          const image = summary.locator(".brochure-model__photo img");
          if (photo) assert.equal(await image.evaluate(async img => { await img.decode(); return img.getAttribute("src"); }), photo);
          else assert.equal(await image.count(), 0);
          assert.equal(await summary.locator('a[href^="tel:"]').count(), 1);
          assert.equal(await summary.locator(`a[href="${showroom}"]`).count(), 1);
          assert.equal(await summary.locator(`a[href="/${locale}/brands/${brand.slug}/"]`).count(), 1);
          assert.equal(await summary.locator(`a[href="/${locale}/brochures/${id}/"][target="_blank"]`).count(),
            ["maxus-s100-28d5", "212-t01-diesel"].includes(id) ? 0 : 1);
          if (id === "maxus-s100") {
            assert.deepEqual(await summary.locator(".brochure-model__specs dd").allTextContents(), ["1,798 cm³", "RWD"]);
          }
          await page.goto(path + "#brand-models");
        }
      }
      await page.close();
    }
  } finally { await browser.close(); }
});
