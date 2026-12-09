import assert from "node:assert/strict";
import { test } from "node:test";
import { chromium } from "playwright-core";

const base = process.env.BASE_URL ?? "http://localhost:3300";
const executablePath = process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";

test("212 catalogue links open the brand models and select the Longwind trim", async () => {
  const browser = await chromium.launch({ executablePath });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 860 }, reducedMotion: "reduce" });
    for (const lang of ["mn", "en"]) {
      await page.goto(`${base}/${lang}/brands/212/`);
      const lineup = page.locator('[data-brand-catalogue="212"]');
      assert.equal(await lineup.locator(".brochure-card").count(), 4);
      assert.equal(await lineup.locator('img[src$="/212-standard.webp"]').count(), 0);
      const navigation = page.locator('nav[data-brand-range="212"]');
      assert.equal(await navigation.locator("li a").count(), 4);
      assert.equal(await navigation.getByRole("link", { name: "Adventurer", exact: true }).count(), 1);
      assert.equal(await page.locator(`a[href="/${lang}/brands/212/t01-diesel/"]`).count(), 0);
      for (const [id, path, photo] of [
        ["212-full", "longwind/?trim=full", "longwind"], ["212-adventurer", "adventurer/", "adventurer"],
        ["212-pickup-diesel", "pickup-diesel/", "pickup"], ["212-highland", "highland/", "highland"],
      ]) {
        const link = lineup.locator(`[data-model="${id}"] .brochure-model-link`);
        assert.equal(await link.getAttribute("href"), `/${lang}/brands/212/${path}`);
        const image = link.locator("img");
        await image.scrollIntoViewIfNeeded();
        assert.equal(await image.evaluate(async img => { await img.decode(); return img.getAttribute("src"); }),
          `/212-models/catalogue-${photo}.webp`);
      }
      await lineup.locator('[data-model="212-full"] .brochure-model-link').click();
      await page.waitForURL(`${base}/${lang}/brands/212/longwind/?trim=full`);
      const trim = page.locator("#longwind-equipment");
      const full = trim.getByRole("button", { name: "Full", exact: true });
      await full.and(trim.locator('[aria-pressed="true"]')).waitFor();
      assert.equal(await trim.getByRole("table").count(), 1);
      assert.equal(await page.locator('article figure img').count(), 1);
      const preview = trim.locator("[data-angle-image]");
      assert.match(await preview.getAttribute("src"), /longwind-black/);
      await trim.getByRole("button", { name: "Standard", exact: true }).click();
      assert.equal(await full.getAttribute("aria-pressed"), "false");
      assert.match(await preview.getAttribute("src"), /longwind-black/);
      await trim.getByRole("button", { name: lang === "mn" ? "Цэнхэр" : "Blue", exact: true }).click();
      assert.match(await preview.getAttribute("src"), /longwind-blue/);
      assert.equal(new URL(page.url()).searchParams.has("trim"), false);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    }
  } finally {
    await browser.close();
  }
});

test("212 cards align, angle controls work, and specifications stay on the model page", async () => {
  const browser = await chromium.launch({ executablePath });
  try {
    const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
    await page.goto(`${base}/en/brands/212/#brand-models`);
    const card = (id) => page.locator(`[data-brand-catalogue="212"] [data-model="${id}"]`);
    const buttons = await Promise.all(["212-full", "212-adventurer", "212-pickup-diesel", "212-highland"].map(
      id => card(id).locator(".brochure-card__cta").boundingBox(),
    ));
    assert.ok(Math.max(...buttons.map(box => box.y)) - Math.min(...buttons.map(box => box.y)) <= 1);

    await page.goto(`${base}/en/brands/212/pickup-diesel/`, { waitUntil: "networkidle" });
    const viewer = page.locator("#pickup-diesel-exterior");
    const image = viewer.locator("[data-angle-image]");
    const original = await image.getAttribute("src");
    assert.match(original, /\/212-models\/pickup-black-/);
    await viewer.getByRole("button", { name: "Next angle", exact: true }).click();
    assert.notEqual(await image.getAttribute("src"), original);
    const angle = viewer.getByRole("slider", { name: "Viewing angle" });
    await angle.focus();
    await page.keyboard.press("End");
    assert.equal(await angle.inputValue(), "8");
    assert.match(await image.getAttribute("src"), /pickup-black-07/);
    assert.equal(await image.evaluate(async img => { await img.decode(); return img.naturalWidth > 0; }), true);

    await page.goto(`${base}/en/brands/212/adventurer/`, { waitUntil: "networkidle" });
    const exterior = page.locator("#adventurer-exterior");
    await exterior.getByRole("button", { name: "Green", exact: true }).click();
    assert.match(await exterior.locator("[data-angle-image]").getAttribute("src"), /adventure-green.webp$/);
    assert.equal(await page.locator("#adventurer-interior figure").count(), 6);
    assert.match(await page.locator("#adventurer-specifications").innerText(), /850 mm/);
  } finally {
    await browser.close();
  }
});

test("Longwind highlights display the 2026 equipment and work on mobile and desktop", async () => {
  const browser = await chromium.launch({ executablePath });
  try {
    for (const [lang, width] of [["mn", 390], ["en", 1440]]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
      const response = await page.goto(`${base}/${lang}/brands/212/longwind/`);
      assert.equal(response.status(), 200);
      const model = page.locator('article[data-212-model="longwind"]');
      for (const section of ["powertrain", "interior", "safety", "chassis", "off-road", "design"]) {
        const id = `longwind-${section}`;
        assert.equal(await model.locator(`#${id}`).count(), 1, id);
      }
      assert.equal(await model.locator("#longwind-ownership").count(), 0);
      assert.doesNotMatch(await model.innerText(), /үйлдвэрийн техникийн мэдээлэл|Technical figures are for the 2026 factory model/i);
      const chassisLink = model.locator('nav a[href="#longwind-chassis"]');
      await chassisLink.click();
      assert.equal(new URL(page.url()).hash, "#longwind-chassis");
      assert.equal(await model.locator("#longwind-chassis h3").count(), 4);
      assert.match(await model.locator("#longwind-powertrain").innerText(), /185 (?:кВт|kW)/);

      for (const [section, name, expected] of [
        ["interior", lang === "mn" ? "Суудал, тав тух" : "Seats and comfort", /Халаалт|халаалт|Heated/],
        ["safety", lang === "mn" ? "Шат хэлбэрийн рам" : "Ladder frame", /96%/],
      ]) {
        const feature = model.locator(`#longwind-${section}`);
        const button = feature.getByRole("button", { name, exact: true });
        await button.focus();
        await page.keyboard.press("Enter");
        assert.equal(await button.getAttribute("aria-pressed"), "true");
        assert.match(await feature.getByRole("heading", { level: 3 }).innerText(), expected);
        const photo = feature.getByRole("img");
        await photo.scrollIntoViewIfNeeded();
        assert.equal(await photo.evaluate(async img => { await img.decode(); return img.naturalWidth > 0; }), true);
      }

      const diagram = model.locator("#longwind-off-road img");
      await diagram.scrollIntoViewIfNeeded();
      assert.equal(await diagram.evaluate(async img => { await img.decode(); return img.naturalWidth > 0; }), true);
      assert.match(await model.locator("#longwind-off-road").innerText(), /910 (?:мм|mm)/);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      await page.close();
    }
  } finally {
    await browser.close();
  }
});

test("Highland and Pickup equipment panels show the selected feature and its photo", async () => {
  const browser = await chromium.launch({ executablePath });
  try {
    for (const { lang, width, slug, buttonName, detail } of [
      { lang: "mn", width: 390, slug: "highland", buttonName: "Бартаат зам", detail: /910 мм/ },
      { lang: "en", width: 1440, slug: "pickup-diesel", buttonName: "Cargo bed", detail: /220 V/ },
    ]) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      await page.goto(`${base}/${lang}/brands/212/${slug}/`);
      const id = `${slug}-equipment`;
      const link = page.locator(`nav a[href="#${id}"]`);
      assert.equal(await link.count(), 1);
      await link.click();
      assert.equal(new URL(page.url()).hash, `#${id}`);
      const equipment = page.locator(`#${id}`);
      const button = equipment.getByRole("button", { name: buttonName, exact: true });
      await button.focus();
      await page.keyboard.press("Enter");
      assert.equal(await button.getAttribute("aria-pressed"), "true");
      assert.match(await equipment.innerText(), detail);
      const image = equipment.getByRole("img");
      await image.scrollIntoViewIfNeeded();
      assert.ok(await image.evaluate(async img => { await img.decode(); return img.naturalWidth; }));
      const gallery = page.locator(`#${slug}-gallery`);
      const thumbnails = gallery.locator("li button");
      assert.ok(await thumbnails.count() >= 15);
      await thumbnails.last().click();
      const lightbox = gallery.getByRole("dialog");
      const originalPhoto = await lightbox.getByRole("img").getAttribute("src");
      await page.keyboard.press("ArrowLeft");
      assert.notEqual(await lightbox.getByRole("img").getAttribute("src"), originalPhoto);
      await page.keyboard.press("Escape");
      assert.equal(await lightbox.count(), 0);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      await page.close();
    }
  } finally {
    await browser.close();
  }
});

test("212 specifications present model data without source comparisons", async () => {
  const browser = await chromium.launch({ executablePath });
  try {
    const page = await browser.newPage();
    const sourceNotes = /Монголын (?:PDF|каталог)|гэж бүртгэсэн|Mongolian (?:PDF|catalog)|factory reference|Factory Highland|· (?:үйлдвэр|factory)/i;

    for (const lang of ["mn", "en"]) {
      await page.goto(`${base}/${lang}/brands/212/t01-diesel/`);
      const diesel = page.locator('article[data-212-model="t01-diesel"]');
      const dieselSpecs = await diesel.locator("#t01-diesel-specifications").innerText();
      const dieselText = await diesel.innerText();
      assert.match(dieselSpecs, /2\.3T/);
      assert.match(dieselSpecs, /4WD/);
      assert.doesNotMatch(dieselText, sourceNotes);
      assert.doesNotMatch(dieselText, /2\.0T|415 (?:N·m|Н·м)/);
      assert.equal(await diesel.locator(`a[href="/${lang}/brochures/212-t01-diesel/"][target="_blank"]`).count(), 0);

      await page.goto(`${base}/${lang}/brands/212/highland/`);
      const highland = page.locator('article[data-212-model="highland"]');
      const highlandText = await highland.innerText();
      assert.match(await highland.locator("#highland-specifications").innerText(), lang === "mn" ? /910 мм/ : /910 mm/);
      assert.doesNotMatch(highlandText, sourceNotes);
      assert.doesNotMatch(highlandText, /1100 (?:мм|mm)|4705 × 1895 × 1936|4811 × 1945 × 1999/);
      assert.equal(await highland.locator('a[href^="https://"]').count(), 0);
    }
  } finally {
    await browser.close();
  }
});

test("212 test-drive links reveal a full-height enquiry form in one column", async () => {
  const browser = await chromium.launch({ executablePath });
  try {
    for (const { model, lang, width, height } of [
      { model: "adventurer", lang: "mn", width: 1920, height: 960 },
      { model: "longwind", lang: "en", width: 1366, height: 768 },
      { model: "pickup-diesel", lang: "mn", width: 360, height: 800 },
    ]) {
      const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
      const enquiryId = `${model}-enquiry`;
      await page.goto(`${base}/${lang}/brands/212/${model}/`);
      await page.locator(`a[href="#${enquiryId}-test-drive"]`).click();
      await page.waitForFunction(id => document.querySelector(`#${id} input[value="test-drive"]`)?.checked, enquiryId);

      const { heading, nav, submit, bottom, name, phone, overflow } = await page.evaluate(id => {
        const section = document.getElementById(id);
        return {
          heading: section.querySelector("h2").getBoundingClientRect().top,
          nav: document.querySelector(".site-header").getBoundingClientRect().bottom,
          submit: section.querySelector('button[type="submit"]').getBoundingClientRect().bottom,
          bottom: section.getBoundingClientRect().bottom,
          name: section.querySelector('input[name="name"]').getBoundingClientRect().toJSON(),
          phone: section.querySelector('input[name="phone"]').getBoundingClientRect().toJSON(),
          overflow: document.documentElement.scrollWidth > innerWidth,
        };
      }, enquiryId);
      assert.ok(heading >= nav, `Enquiry heading is under the navigation at ${width}px`);
      assert.ok(submit <= height, `Enquiry submit button is below the viewport at ${width}px`);
      assert.ok(Math.abs(bottom - height) <= 1, `Enquiry section does not fill the viewport at ${width}px`);
      assert.equal(name.left, phone.left);
      assert.ok(name.bottom < phone.top);
      assert.equal(overflow, false);
      await page.close();
    }
  } finally {
    await browser.close();
  }
});
