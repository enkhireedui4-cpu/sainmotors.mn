import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const base = process.env.BASE_URL ?? "http://localhost:3200";
let browser;
before(async () => {
  browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe" });
});
after(async () => { await browser?.close(); });

test("the BYD service context is visible on the form, stored with the request and confirmed", async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  try {
    let request;
    await page.route("**/functions/v1/submit-feedback", route => {
      request = route.request().postDataJSON();
      return route.fulfill({ status: 201, json: { id: "audit-feedback-test" }, headers: { "access-control-allow-origin": "*" } });
    });
    await page.goto(base + "/en/contact/?intent=service&brand=byd#enquiry-heading");
    const route = page.locator("[data-enquiry-contact] h2");
    await route.waitFor();
    const label = await route.innerText();
    const form = page.locator(".feedback-form");
    await page.locator("[data-enquiry-contact]").getByRole("link", { name: "Send a message" }).press("Enter", { timeout: 3000 });
    assert.equal(await page.evaluate(() => document.activeElement?.id), "feedback-form");
    assert.ok((await form.innerText()).includes(label));
    assert.equal(await form.locator("#feedback-showroom").inputValue(), "byd-4s");
    await form.locator("#feedback-name").fill("Synthetic audit");
    await form.locator("#feedback-phone").fill("99112233");
    await form.locator("#feedback-comment").fill("Service question");
    await form.locator("#feedback-consent").check();
    await form.getByRole("button", { name: "Send", exact: true }).click();
    const confirmation = page.locator(".feedback-success");
    await confirmation.waitFor();
    assert.equal(request.showroom, "byd-4s");
    assert.equal(request.message, `${label}\n\nService question`);
    assert.ok((await confirmation.innerText()).includes(label));
    await page.getByRole("link", { name: "General feedback", exact: true }).click();
    await page.waitForURL(url => !url.searchParams.has("brand") && url.hash === "#feedback-form");
    await page.locator(".feedback-form").waitFor();
    assert.equal(await page.locator(".feedback-form__context").count(), 0);
  } finally { await page.close(); }
});

test("localized catalogue search matches model names and trim and combines with the brand filter", async () => {
  const page = await browser.newPage({ viewport: { width: 320, height: 750 }, reducedMotion: "reduce" });
  try {
    await page.goto(base + "/mn/brochures/");
    const search = page.getByRole("searchbox");
    await search.fill("T 77");
    await page.waitForURL(url => url.searchParams.get("q") === "T 77");
    assert.deepEqual(await page.locator(".brochure-card h4").allTextContents(), ["T77"]);
    await page.getByRole("button", { name: "BYD", exact: true }).click();
    assert.equal(await page.locator(".brochure-card").count(), 0);
    await page.getByText("Загвар олдсонгүй", { exact: true }).waitFor();
    await page.getByRole("button", { name: "Бүх брэнд", exact: true }).click();
    await page.reload();
    await page.locator("#brochure-search:enabled").waitFor();
    assert.equal(await search.inputValue(), "T 77");
    await search.fill("Т77");
    assert.deepEqual(await page.locator(".brochure-card h4").allTextContents(), ["T77"]);
    await search.fill("RD6 4WD");
    assert.deepEqual(await page.locator(".brochure-card h4").allTextContents(), ["RD6"]);
    assert.equal(await page.locator(".brochure-card p").first().innerText(), "4WD");
  } finally { await page.close(); }
});

test("the catalogue has no empty photo panels and readable controls at phone widths", async () => {
  const page = await browser.newPage({ viewport: { width: 320, height: 750 }, reducedMotion: "reduce" });
  try {
    await page.goto(base + "/mn/brochures/");
    assert.equal(await page.locator(".brochure-card__media:empty").count(), 0);
    for (const width of [320, 390, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      const targets = await page.locator(".brochure-card__cta,.brochure-card__pdf").evaluateAll(elements => elements.map(element => ({
        fontSize: Number.parseFloat(getComputedStyle(element).fontSize),
        height: element.getBoundingClientRect().height,
        clips: element.scrollWidth > element.clientWidth,
      })));
      assert.ok(targets.length > 60);
      assert.ok(targets.every(target => target.fontSize >= 14 && target.height >= 48 && !target.clips), `${width}px`);
    }
    const firstJetourRow = await page.locator("#catalog-jetour + ul .brochure-card:not(.brochure-card--text)").evaluateAll(cards => {
      const top = cards[0].getBoundingClientRect().top;
      return cards.filter(card => card.getBoundingClientRect().top === top).map(card => card.querySelector(".brochure-card__cta").getBoundingClientRect().bottom);
    });
    assert.ok(firstJetourRow.length > 1 && Math.max(...firstJetourRow) - Math.min(...firstJetourRow) < 1);
  } finally { await page.close(); }
});

test("a mobile visitor can jump to repairs from the first screen", async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  try {
    await page.goto(base + "/mn/services/");
    const shortcut = page.locator('main nav a[href="#service-repair"]');
    const bounds = await shortcut.boundingBox();
    assert.ok(bounds && bounds.y + bounds.height <= 844);
    await shortcut.press("Enter");
    await page.waitForURL("**/#service-repair");
    assert.equal(await page.evaluate(() => document.activeElement?.id), "service-repair");
  } finally { await page.close(); }
});

test("T77 price and driving actions preselect their topic without clearing contact fields", async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  try {
    await page.goto(base + "/mn/brands/bestune/t77/");
    const form = page.locator("#t77-enquiry form");
    const testDrive = form.locator('[name="topic"][value="test-drive"]');
    const price = form.locator('[name="topic"][value="quote"]');
    await page.getByRole("link", { name: "Туршилтын жолоодлого", exact: true }).click();
    await form.locator('[name="topic"][value="test-drive"]:checked').waitFor();
    assert.equal(await price.isChecked(), false);
    await form.locator('[name="name"]').fill("Жишээ хэрэглэгч");
    await form.locator('[name="topic"][value="information"]').check();
    await page.getByRole("link", { name: "Үнэ лавлах", exact: true }).click();
    await form.locator('[name="topic"][value="quote"]:checked').waitFor();
    assert.equal(await testDrive.isChecked(), false);
    assert.equal(await form.locator('[name="topic"][value="information"]').isChecked(), true);
    assert.equal(await form.locator('[name="name"]').inputValue(), "Жишээ хэрэглэгч");
    await page.reload();
    await form.locator('[name="topic"][value="quote"]:checked').waitFor();
    await page.getByRole("link", { name: "Туршилтын жолоодлого", exact: true }).click();
    await form.locator('[name="topic"][value="test-drive"]:checked').waitFor();
    assert.equal(await price.isChecked(), false);
  } finally { await page.close(); }
});
