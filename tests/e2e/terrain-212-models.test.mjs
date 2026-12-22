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

test("Longwind's film loads after the exterior on both trim views", async () => {
  const browser = await chromium.launch({ executablePath });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 860 }, reducedMotion: "reduce" });
    for (const [lang, trim, title] of [
      ["mn", "", "212 Longwind-ийн танилцуулга видео"],
      ["en", "?trim=full", "212 Longwind vehicle film"],
    ]) {
      await page.goto(`${base}/${lang}/brands/212/longwind/${trim}`);
      const film = page.locator("#longwind-film");
      assert.equal(await film.getByRole("heading", { name: title, exact: true }).count(), 1);
      assert.equal(await film.evaluate(section => {
        const exterior = document.getElementById("longwind-exterior");
        return Boolean(exterior.compareDocumentPosition(section) & Node.DOCUMENT_POSITION_FOLLOWING);
      }), true);

      const video = film.locator("video");
      assert.equal(await video.getAttribute("src"), "/video/212-longwind.mp4?v=2");
      assert.equal(await video.getAttribute("poster"), "/resized/1200/video/212-longwind-poster.webp");
      assert.equal(await video.getAttribute("width"), "1600");
      assert.equal(await video.getAttribute("height"), "720");
      await video.evaluate(player => { player.preload = "metadata"; player.load(); });
      await page.waitForFunction(() => document.querySelector("#longwind-film video")?.readyState >= 1);
      const playback = await video.evaluate(async player => {
        const poster = new Image();
        poster.src = player.poster;
        await poster.decode();
        return {
          controls: player.controls, playsInline: player.playsInline,
          video: [player.videoWidth, player.videoHeight], poster: [poster.naturalWidth, poster.naturalHeight],
        };
      });
      assert.deepEqual(playback, { controls: true, playsInline: true, video: [1920, 864], poster: [1200, 540] });
      const box = await video.boundingBox();
      const pageWidth = await page.evaluate(() => document.documentElement.clientWidth);
      assert.ok(box && pageWidth - box.width <= 25, "The film uses nearly the full phone width");
      assert.ok(Math.abs(box.width / box.height - 20 / 9) < .01, "The film keeps its aspect ratio");
    }
  } finally {
    await browser.close();
  }
});

test("212 cards align and the model pages present the relevant views and specifications", async () => {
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
    assert.equal(await page.locator("#pickup-diesel-exterior, [data-angle-image]").count(), 0);
    assert.equal(await page.getByRole("link", { name: "360°", exact: true }).count(), 0);
    assert.equal(await page.locator('#pickup-diesel-gallery, a[href="#pickup-diesel-gallery"]').count(), 0);
    assert.equal(await page.locator("#pickup-diesel-paint [aria-pressed]").count(), 4);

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

test("212 Highland and Pickup display their equipment sections in order", async () => {
  const browser = await chromium.launch({ executablePath });
  try {
    for (const { lang, width, slug, chapters } of [
      { lang: "mn", width: 390, slug: "highland", chapters: ["equipment", "gear", "cabin", "off-road", "safety"] },
      { lang: "en", width: 1440, slug: "pickup-diesel", chapters: ["equipment", "comfort", "powertrain", "off-road", "chassis", "safety", "cargo", "paint", "interior-colours"] },
    ]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
      await page.goto(`${base}/${lang}/brands/212/${slug}/`);
      const id = `${slug}-equipment`;
      assert.deepEqual(await page.locator("[data-model-chapter], #highland-cabin").evaluateAll(sections => sections.map(section => section.id)),
        chapters.map(chapter => `${slug}-${chapter}`));
      const link = page.locator(`nav a[href="#${id}"]`);
      assert.equal(await link.count(), 1);
      await link.click();
      assert.equal(new URL(page.url()).hash, `#${id}`);
      const offRoad = page.locator(`#${slug}-off-road`);
      assert.match(await offRoad.innerText(), slug === "highland" ? /910 мм/ : /800 mm/);
      for (const chapter of chapters) {
        const image = page.locator(`#${slug}-${chapter}`).getByRole("img").first();
        await image.scrollIntoViewIfNeeded();
        assert.ok(await image.evaluate(async img => { await img.decode(); return img.naturalWidth; }));
      }
      if (slug === "highland") {
        assert.deepEqual(await page.locator(`#${id} ul`).evaluateAll(lists => lists.map(list => list.children.length)), [3, 4]);
        const cabin = page.locator("#highland-cabin");
        assert.equal(await cabin.locator("figure figcaption").count(), 5);
        assert.equal(await cabin.locator("button[aria-pressed]").count(), 0);
        const display = cabin.getByRole("img", { name: /Цасны горим/ });
        await display.scrollIntoViewIfNeeded();
        assert.match(await display.getAttribute("src"), /highland-cabin-snow-mode\.webp$/);
        assert.ok(await display.evaluate(async img => { await img.decode(); return img.naturalWidth; }));
        const technical = page.locator("#highland-specifications details").first();
        assert.equal(await technical.getAttribute("open"), null);
        await technical.locator("summary").focus();
        await page.keyboard.press("Enter");
        assert.equal(await technical.getAttribute("open"), "");
        assert.match(await technical.innerText(), /185 кВт/);
        assert.equal(await page.locator('#highland-gallery, a[href="#highland-gallery"]').count(), 0);
      } else {
        assert.equal(await page.locator("#pickup-diesel-powertrain img").count(), 3);
        assert.equal(await offRoad.locator("li").count(), 10);
        assert.match(await page.locator("#pickup-diesel-cargo").innerText(), /220 V/);
        const paint = page.locator("#pickup-diesel-paint");
        await paint.getByRole("button", { name: "Previous view" }).click();
        assert.equal(await paint.getByRole("button", { name: "Dark red", exact: true }).getAttribute("aria-pressed"), "true");
        assert.match(await paint.getByRole("img").getAttribute("src"), /p01-studio-red\.webp$/);
        const interior = page.locator("#pickup-diesel-interior-colours");
        await interior.getByRole("button", { name: "Next view" }).click();
        assert.equal(await interior.getByRole("button", { name: "Brown and black", exact: true }).getAttribute("aria-pressed"), "true");
        assert.match(await interior.getByRole("img").getAttribute("src"), /p01-brown-interior\.webp$/);
        await interior.getByRole("button", { name: "Black", exact: true }).click();
        assert.match(await interior.getByRole("img").getAttribute("src"), /p01-cabin\.webp$/);
        const features = page.locator("#pickup-diesel-specifications details");
        await features.locator("summary").click();
        assert.match(await features.innerText(), /220 V/);
      }
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      await page.close();
    }
  } finally {
    await browser.close();
  }
});

test("Highland and Pickup specifications fit on desktop with the vehicle centered beside the table", async () => {
  const browser = await chromium.launch({ executablePath });
  try {
    for (const [slug, lang, width, height, expected] of [
      ["pickup-diesel", "mn", 1920, 940, /1555 × 1520 × 490 мм/],
      ["pickup-diesel", "en", 1366, 768, /1555 × 1520 × 490 mm/],
      ["highland", "mn", 1920, 940, /910 мм/],
      ["highland", "en", 1366, 768, /910 mm/],
    ]) {
      const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
      const id = `${slug}-specifications`;
      await page.goto(`${base}/${lang}/brands/212/${slug}/`);
      const specs = page.locator(`#${id}`);
      await page.locator(`nav a[href="#${id}"]`).click();
      await page.waitForFunction(sectionId => document.getElementById(sectionId).getBoundingClientRect().top < 125, id);
      await specs.locator("img").evaluate(image => image.decode());
      assert.equal(await specs.locator("tbody tr").count(), 10);
      assert.match(await specs.getByRole("table").innerText(), expected);
      assert.equal(await specs.locator("details:not([open])").count(), 1);

      const layout = await specs.evaluate(section => {
        const bounds = section.getBoundingClientRect();
        const { bottom: header } = document.querySelector(".site-header").getBoundingClientRect();
        const image = section.querySelector("img");
        const picture = image.getBoundingClientRect();
        const column = image.parentElement.getBoundingClientRect();
        const copy = image.previousElementSibling.getBoundingClientRect();
        return {
          top: bounds.top, bottom: bounds.bottom, header,
          horizontalOffset: Math.abs((picture.left + picture.right - column.left - column.right) / 2),
          verticalOffset: Math.abs((picture.top + picture.bottom - copy.bottom - column.bottom) / 2),
        };
      });
      assert.ok(layout.top >= layout.header - 1 && layout.bottom <= height + 1, JSON.stringify(layout));
      assert.ok(layout.horizontalOffset < 2 && layout.verticalOffset < 2, JSON.stringify(layout));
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
