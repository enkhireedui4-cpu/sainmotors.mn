import assert from "node:assert/strict";
import { test } from "node:test";
import { chromium } from "playwright-core";

const base = process.env.BASE_URL ?? "http://localhost:3300";
const executablePath = process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const models = [
  { name: "S06", trim: "1.5T · 6DCT Pro", galleryCount: 8, hasHeroFilm: false },
  { name: "S07", trim: "1.6T · 7DCT", galleryCount: 3, hasHeroFilm: false },
  { name: "S08", trim: "1.5TD · 1DHT", galleryCount: 10, hasHeroFilm: true },
];

test("SOUEAST model profiles live under Brands and use local images, specifications and enquiries", async () => {
  const browser = await chromium.launch({ executablePath });
  try {
    const page = await browser.newPage({ reducedMotion: "reduce" });
    const pageErrors = [];
    const enquiries = [];
    page.on("pageerror", error => pageErrors.push(error.message));
    await page.route("**/functions/v1/submit-feedback", route => {
      enquiries.push(route.request().postDataJSON());
      return route.fulfill({ status: 201, json: { id: "soueast-profile-test" } });
    });
    for (const [locale, width] of [["mn", 320], ["en", 1440]]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`${base}/${locale}/brands/soueast/`);
      const brandPage = page.url();
      for (const { name, trim, galleryCount, hasHeroFilm } of models) {
        const slug = name.toLowerCase();
        const id = "soueast-" + slug;
        const href = `/${locale}/brands/soueast/${slug}/`;
        const card = page.locator(".brochure-card").filter({ has: page.getByRole("heading", { name, exact: true }) });
        assert.equal(await card.locator(".brochure-model-link").getAttribute("href"), href);
        await card.locator(".brochure-model-link").click();
        await page.waitForURL(base + href);
        await page.locator(`.site-nav a[href="/${locale}/brands/"][aria-current="page"]`).waitFor({ state: "attached" });
        const profile = page.locator(`[data-model="${id}"]`);
        assert.equal(await profile.getByRole("heading", { level: 1 }).count(), 1);
        assert.ok((await profile.locator("header").innerText()).includes(trim));

        const sourcePath = `/soueast-models/${name.toLowerCase()}/source/`;
        if (!hasHeroFilm) {
          const hero = profile.locator("header img").first();
          await hero.waitFor();
          await hero.evaluate(image => image.decode());
          assert.ok((await hero.getAttribute("src")).startsWith(sourcePath));
        }
        assert.equal(await profile.locator(`a[download], a[href^="${sourcePath}"], a[href*="nmesis.up.railway.app"]`).count(), 0);
        const exterior = profile.locator(`#${id}-exterior-options`);
        const option = exterior.locator("button[aria-pressed]").last();
        await option.focus();
        await page.keyboard.press("Enter");
        await exterior.locator('button[aria-pressed="true"]').and(option).waitFor();
        assert.equal(await option.getAttribute("aria-pressed"), "true");
        const preview = exterior.locator("figure img");
        assert.ok((await preview.getAttribute("src")).startsWith(sourcePath));
        assert.ok(await preview.evaluate(image => image.decode().then(() => image.naturalWidth)));

        const interior = profile.locator(`#${id}-interior section[data-kind="interior"]`).first();
        const initialCabin = await interior.locator("figure img").getAttribute("src");
        if (name === "S07") {
          await interior.getByRole("button", { name: locale === "mn" ? "Дараах зураг" : "Next photo" }).click();
        } else {
          await interior.locator("button[aria-pressed]").last().click();
        }
        const cabinView = interior.locator(`figure img:not([src="${initialCabin}"])`);
        await cabinView.waitFor();
        assert.ok((await cabinView.getAttribute("src")).startsWith(sourcePath));
        const gallery = profile.locator(`#${id}-gallery`);
        assert.equal(await gallery.locator('button[aria-haspopup="dialog"]').count(), galleryCount);
        if (name !== "S07") {
          await gallery.getByRole("button", { name: locale === "mn" ? "Дараах зургууд" : "Next photos" }).click();
          await page.waitForFunction(sectionId =>
            document.getElementById(sectionId)?.querySelector('[role="region"]')?.scrollLeft > 0, `${id}-gallery`);
          assert.equal(await profile.locator(`#${id}-interior [data-chapter="true"]`).count(), name === "S06" ? 2 : 6);
        }
        const films = profile.locator("header video");
        assert.equal(await films.count(), Number(hasHeroFilm));
        if (name === "S07") {
          assert.equal(await profile.locator("#soueast-s07-configurator img").getAttribute("src"),
            "/soueast-models/s07/rotation/black-poster.webp");
        }
        for (const film of await films.all()) {
          const src = await film.getAttribute("src");
          assert.ok(src.startsWith(sourcePath));
          const response = await page.request.get(base + src, { headers: { Range: "bytes=0-15" } });
          assert.match(response.headers()["content-type"], /video\/mp4/);
          assert.equal(response.status(), 206);
          assert.equal((await response.body()).toString("ascii", 4, 8), "ftyp");
          await response.dispose();
        }
        const specs = profile.locator(`#${id}-specifications`);
        assert.ok(await specs.locator("tbody tr").count() >= 8);
        const brochure = `/brochures/${id}/brochure.pdf`;
        assert.ok(await profile.locator(`a[href="/${locale}/brochures/${id}/"]`).count());
        assert.equal((await page.request.head(base + brochure)).headers()["content-type"], "application/pdf");
        await profile.locator(`a[href="#${id}-enquiry-test-drive"]`).first().click();
        const enquiry = profile.locator(`#${id}-enquiry`);
        await enquiry.locator('input[name="topic"][value="test-drive"]:checked').waitFor();
        if (locale === "en") {
          await enquiry.locator('input[name="name"]').fill("Synthetic SOUEAST lead");
          await enquiry.locator('input[name="phone"]').fill("00000000");
          await enquiry.locator('input[name="consent"]').check();
          await enquiry.getByRole("button", { name: "Send enquiry" }).click();
          await enquiry.getByRole("status").waitFor();
          assert.equal(enquiries.at(-1).message, `SOUEAST ${name}\nTest drive`);
          assert.equal(enquiries.at(-1).showroom, "jetour-c1");
        }
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
        const oldHref = `/${locale}/brochures/models/${id}/`;
        const oldResponse = await page.request.get(base + oldHref);
        assert.equal(oldResponse.status(), 200, oldHref);
        const oldHtml = await oldResponse.text();
        assert.ok(oldHtml.includes(`data-model="${id}"`), oldHref);
        assert.match(oldHtml, new RegExp(`<link rel="canonical" href="https?://[^"]+${href}"`));
        await page.goto(brandPage);
      }
    }
    assert.equal(enquiries.length, 3);
    assert.deepEqual(pageErrors, []);
  } finally {
    await browser.close();
  }
});

test("S08 plays the muted film in its hero on mobile and lets the visitor pause it", async () => {
  const browser = await chromium.launch({ executablePath });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "no-preference" });
    await page.goto(`${base}/en/brands/soueast/s08/`);
    const hero = page.locator('article[data-model="soueast-s08"] header');
    const film = hero.locator("video");
    assert.equal(await film.count(), 1);
    assert.match(await film.getAttribute("poster"), /\/s08\/source\/.*\.webp$/);
    await page.waitForFunction(() => {
      const video = document.querySelector('article[data-model="soueast-s08"] header video');
      return video && video.muted && video.playsInline && !video.paused && video.currentTime > .15;
    });
    await hero.getByRole("button", { name: "Pause video" }).click();
    assert.equal(await film.evaluate(video => video.paused), true);
    assert.equal(await page.locator("#soueast-s08-film").count(), 0);
  } finally {
    await browser.close();
  }
});

test("S06 and S08 omit the 360° viewer and S07 keeps rotation and colours in view", async () => {
  const browser = await chromium.launch({ executablePath });
  try {
    const page = await browser.newPage({ viewport: { width: 1366, height: 768 }, reducedMotion: "reduce" });
    await page.route("**/nmesis.up.railway.app/**", route => route.abort());
    for (const locale of ["mn", "en"]) {
      for (const model of ["s06", "s08"]) {
        const id = `soueast-${model}`;
        const response = await page.goto(`${base}/${locale}/brands/soueast/${model}/`);
        assert.equal(response.status(), 200);
        const profile = page.locator(`[data-model="${id}"]`);
        assert.equal(await profile.count(), 1);
        assert.equal(await profile.locator(`a[href="#${id}-configurator"]`).count(), 0);
        assert.equal(await profile.locator(`#${id}-configurator`).count(), 0);
        assert.equal(await page.locator('iframe[src*="nmesis.up.railway.app"]').count(), 0);
      }
    }

    await page.goto(`${base}/en/brands/soueast/s07/`);
    const section = page.locator("#soueast-s07-configurator");
    await page.locator('a[href="#soueast-s07-configurator"]').click();
    await page.waitForURL("**/#soueast-s07-configurator");
    const layout = await section.evaluate(viewer => {
      const heading = viewer.querySelector("h2").getBoundingClientRect();
      const navigation = document.querySelector(".brand-section-nav").getBoundingClientRect();
      const colours = viewer.querySelector('[role="group"]').getBoundingClientRect();
      return { headingTop: heading.top, navigationBottom: navigation.bottom, coloursBottom: colours.bottom, viewportHeight: innerHeight };
    });
    assert.ok(layout.headingTop >= layout.navigationBottom, "The heading clears the sticky navigation");
    assert.ok(layout.coloursBottom <= layout.viewportHeight, "All colour controls are visible after opening the tab");
    const video = section.locator("video");
    await video.waitFor();
    assert.match(await video.getAttribute("src"), /\/rotation\/black\.mp4$/);
    assert.equal(await section.getByRole("slider").count(), 0);
    const car = section.getByRole("button", { name: /^Rotate the car/ });
    await car.click();
    assert.match(await car.getAttribute("aria-label"), /12°$/);
    await car.press("ArrowRight");
    assert.match(await car.getAttribute("aria-label"), /24°$/);
    await page.waitForFunction(() => {
      const player = document.querySelector("#soueast-s07-configurator video");
      return !player.seeking && Number.isFinite(player.duration) &&
        Math.abs(player.currentTime / player.duration * 360 - 24) < 2;
    });
    const white = section.getByRole("button", { name: "White", exact: true });
    await white.click();
    assert.equal(await white.getAttribute("aria-pressed"), "true");
    assert.match(await car.getAttribute("aria-label"), /White · 24°$/);
    assert.match(await video.getAttribute("src"), /\/rotation\/white\.mp4$/);
    await page.waitForFunction(() => {
      const player = document.querySelector("#soueast-s07-configurator video");
      return !player.seeking && Number.isFinite(player.duration) &&
        Math.abs(player.currentTime / player.duration * 360 - 24) < 2;
    });
    await video.scrollIntoViewIfNeeded();
    const frame = await video.boundingBox();
    assert.ok(frame);
    await page.mouse.move(frame.x + frame.width * .5, frame.y + frame.height * .5);
    await page.mouse.down();
    await page.mouse.move(frame.x + frame.width * .25, frame.y + frame.height * .5, { steps: 4 });
    await page.mouse.up();
    assert.doesNotMatch(await car.getAttribute("aria-label"), /24°$/);
    assert.equal(await section.locator("a[download]").count(), 0);

    await page.getByRole("link", { name: "Request a quote" }).click();
    await page.locator('#soueast-s07-enquiry input[name="topic"][value="quote"]:checked').waitFor();
  } finally {
    await browser.close();
  }
});

test("S07 mobile rotation finishes the latest touch angle without overlapping video seeks", async () => {
  const browser = await chromium.launch({ executablePath });
  try {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: "no-preference",
    });
    await page.addInitScript(() => {
      window.s07OverlappingSeeks = 0;
      const time = Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype, "currentTime");
      Object.defineProperty(HTMLMediaElement.prototype, "currentTime", {
        ...time,
        set(value) {
          if (this.seeking && this.closest("#soueast-s07-configurator")) window.s07OverlappingSeeks++;
          time.set.call(this, value);
        },
      });
    });
    await page.goto(`${base}/en/brands/soueast/s07/`);
    const selector = "#soueast-s07-configurator";
    const section = page.locator(selector);
    assert.equal(await section.locator("video").count(), 0);
    await page.locator(`a[href="${selector}"]`).tap();
    const video = section.locator("video");
    await page.waitForFunction(id => {
      const player = document.querySelector(id + " video");
      return player?.currentTime > .1 && !player.paused;
    }, selector);
    await section.getByRole("button", { name: "Pause automatic rotation" }).tap();
    await page.waitForFunction(id => document.querySelector(id + " video")?.paused, selector);
    const initialTime = await video.evaluate(player => player.currentTime);
    const stage = section.getByRole("button", { name: /^Rotate the car/ });
    const box = await stage.boundingBox();
    assert.ok(box);
    const x = Math.round(box.x + box.width * .72);
    const y = Math.round(box.y + box.height * .5);
    const device = await page.context().newCDPSession(page);
    await device.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    await device.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
    for (let i = 1; i <= 12; i++) {
      await device.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: x - 10 * i, y }] });
    }
    await device.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    const angle = Number((await stage.getAttribute("aria-label")).match(/(\d+)°$/)[1]);
    await page.waitForFunction(({ id, angle }) => {
      const player = document.querySelector(id + " video");
      return !player.seeking && Math.abs(player.currentTime / player.duration * 360 - angle) < 2;
    }, { id: selector, angle });
    assert.ok(Math.abs(await video.evaluate(player => player.currentTime) - initialTime) > 1);
    assert.equal(await page.evaluate(() => window.s07OverlappingSeeks), 0);
  } finally {
    await browser.close();
  }
});

test("SOUEAST large photos stay in place and thumbnails open a browsable gallery", async () => {
  const browser = await chromium.launch({ executablePath });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const url = `${base}/mn/brands/soueast/s06/`;
    await page.goto(url);
    for (const selector of [
      'article[data-model="soueast-s06"] header img',
      '#soueast-s06-exterior-options figure img',
    ]) {
      const image = page.locator(selector).first();
      assert.equal(await image.locator('xpath=ancestor::button').count(), 0);
      await image.click();
      assert.equal(await page.getByRole("dialog").count(), 0);
    }
    const controls = [
      page.locator('#soueast-s06-dimensions button[aria-haspopup="dialog"]').first(),
      page.locator('#soueast-s06-gallery button[aria-haspopup="dialog"]').first(),
    ];
    for (const [index, control] of controls.entries()) {
      assert.equal(await control.count(), 1);
      const source = await control.locator("img").getAttribute("src");
      await control.click();
      const preview = page.getByRole("dialog");
      await preview.waitFor();
      const large = preview.locator('img:not(button img)');
      assert.equal(await large.getAttribute("src"), source);
      assert.equal(page.url(), url);
      assert.equal(page.context().pages().length, 1);
      if (index === 0) {
        await page.keyboard.press("Escape");
      } else {
        const thumbnails = preview.locator('button[aria-pressed="false"]');
        const second = await thumbnails.first().locator("img").getAttribute("src");
        await preview.getByRole("button", { name: "Дараах зураг", exact: true }).click();
        assert.equal(await large.getAttribute("src"), second);
        await page.keyboard.press("ArrowLeft");
        assert.equal(await large.getAttribute("src"), source);
        await thumbnails.first().click();
        assert.equal(await large.getAttribute("src"), second);
        await preview.getByRole("button", { name: "Хаах" }).click();
      }
      await preview.waitFor({ state: "hidden" });
      assert.ok(await control.evaluate(button => button === document.activeElement));
    }
  } finally {
    await browser.close();
  }
});
