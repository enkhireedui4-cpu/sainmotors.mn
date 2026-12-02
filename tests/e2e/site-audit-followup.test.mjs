import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const base = process.env.BASE_URL ?? "http://localhost:3300";
let browser;
before(async () => {
  browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe",
    headless: true,
  });
});
after(async () => { await browser?.close(); });

test("every catalogue card offers an honest primary destination and only available PDF links", async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  try {
    await page.goto(base + "/mn/brochures/");
    const cards = page.locator(".brochure-card");
    assert.equal(await cards.count(), 40);
    assert.equal(await page.locator("button.brochure-model-link").count(), 0);
    for (const card of await cards.all()) {
      const primary = card.locator("a.brochure-model-link");
      assert.equal(await primary.count(), 1);
      assert.equal(await card.locator(".brochure-card__media").count(), await primary.locator(".brochure-card__media img").count());
      assert.equal(await primary.locator("h4").count(), 1);
    }
    const available = page.locator('.brochure-card a[target="_blank"]');
    assert.equal(await available.count(), 37);
    assert.equal(await available.getByText("PDF брошур", { exact: true }).count(), 37);
    const noProfile = cards.filter({ has: page.getByRole("heading", { name: "S08", exact: true }) });
    assert.equal(await noProfile.locator("a.brochure-model-link").getAttribute("href"), "/mn/contact/?intent=sales&brand=soueast#enquiry-heading");
    const x70 = cards.filter({ has: page.getByRole("heading", { name: "X70 Plus", exact: true }) });
    assert.equal(await x70.locator("a.brochure-model-link").getAttribute("href"), "https://jetour.mn/models/x70-plus");
    const ti7 = cards.filter({ has: page.getByRole("heading", { name: "TI 7", exact: true }) });
    assert.equal(await ti7.locator("a.brochure-model-link").getAttribute("href"), "/mn/brands/byd/ti-7/");
    assert.equal(await ti7.locator("a").count(), 1);
  } finally { await page.close(); }
});

test("T77 opens the Sansar showroom with the BESTUNE sales contact selected", async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  try {
    await page.goto(base + "/mn/brands/bestune/t77/");
    await page.getByRole("link", { name: "Шоурум үзэх", exact: true }).first().click();
    await page.waitForURL(url => url.pathname === "/mn/locations/");
    const url = new URL(page.url());
    assert.equal(url.searchParams.get("brand"), "bestune");
    assert.equal(url.hash, "#sansar");
    await page.locator('.location-directory[data-ready="true"]').waitFor();
    const showroom = page.locator("#sansar");
    await showroom.locator('button[aria-expanded="true"]').waitFor();
    assert.equal(await showroom.locator('a[href^="tel:"]').first().getAttribute("href"), "tel:+97672998855");
    assert.equal(await showroom.locator('a[href^="tel:"]').count(), 1);
    assert.equal(await showroom.locator("address").isVisible(), true);
    assert.equal(await showroom.locator(".location-directory__hours").isVisible(), true);
    assert.equal(await showroom.locator(".location-directory__map").isVisible(), true);
    await showroom.locator("button.location-directory__toggle").click();
    assert.equal(await showroom.locator('button[aria-expanded="false"]').count(), 1);
    await page.locator("#location-brand").selectOption("byd");
    await page.waitForURL(url => url.searchParams.get("brand") === "byd");
    await page.goBack();
    await showroom.locator('button[aria-expanded="true"]').waitFor();
    await page.goto(base + "/mn/locations/?brand=maxus#darkhan");
    await page.locator('.location-directory[data-ready="true"]').waitFor();
    await page.locator('#darkhan button[aria-expanded="true"]').waitFor();
    assert.equal(await page.locator('#darkhan a[href^="tel:"]').first().getAttribute("href"), "tel:+97688085595");
  } finally { await page.close(); }
});

test("contact leads with the selected service team and links the applicable policy beside consent", async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  try {
    await page.goto(base + "/en/contact/");
    await page.getByRole("link", { name: "BYD service and repairs", exact: true }).press("Enter");
    const route = page.locator("[data-enquiry-contact]");
    await route.locator('a[href="tel:+97672508855"]').waitFor();
    assert.equal(await page.evaluate(() => document.activeElement?.id), "enquiry-heading");
    await page.keyboard.press("Tab");
    assert.equal(await page.evaluate(() => document.activeElement?.getAttribute("href")), "tel:+97672508855");
    assert.equal(await route.evaluate(element => Boolean(element.compareDocumentPosition(document.querySelector(".feedback-form")) & Node.DOCUMENT_POSITION_FOLLOWING)), true);
    assert.equal(await page.getByRole("heading", { name: "Head office", exact: true }).count(), 1);
    assert.match(await page.getByRole("link", { name: "Find Ayud Tower on the map", exact: true }).getAttribute("href"), /Ayud%20Tower/);
    assert.equal(await page.getByRole("link", { name: "Directions to the JETOUR C1 showroom", exact: true }).count(), 1);
    const policy = page.locator(".feedback-consent").getByRole("link", { name: "Privacy policy" });
    await policy.click();
    await page.waitForURL("**/en/privacy/");
    const policyText = await page.locator("main").innerText();
    assert.match(policyText, /general feedback form/i);
    assert.doesNotMatch(policyText, /draft awaiting legal review/i);
  } finally { await page.close(); }
});

test("partner logos navigate to their catalogue and the JETOUR showroom link has a clear tap target", async () => {
  const page = await browser.newPage({ viewport: { width: 320, height: 750 }, reducedMotion: "reduce" });
  try {
    for (const path of ["/mn/about/", "/mn/brands/rely/"]) {
      await page.goto(base + path);
      const brand = page.locator('main a[aria-label="FAW BESTUNE"]').first();
      assert.equal(await brand.getAttribute("href"), "/mn/brochures/?brand=bestune#catalog");
    }
    await page.goto(base + "/mn/locations/#jetour-c1");
    await page.locator('.location-directory[data-ready="true"]').waitFor();
    const showroom = page.locator("#jetour-c1");
    await showroom.locator('button[aria-expanded="true"]').waitFor();
    const brand = showroom.getByRole("link", { name: "JETOUR", exact: true });
    const box = await brand.boundingBox();
    assert.ok(box && box.height >= 44);
    await page.getByRole("button", { name: /Улаанбаатар \d+ байршил/ }).press("Enter");
    await page.waitForURL(url => url.searchParams.get("city") === "ulaanbaatar");
    assert.equal(await page.evaluate(() => document.activeElement?.id), "network-directory");
    await page.goto(base + "/mn/brochures/");
    assert.equal(await page.locator(".brochure-card__cta").evaluateAll(buttons => buttons.filter(button => button.scrollWidth > button.clientWidth).length), 0);
  } finally { await page.close(); }
});
