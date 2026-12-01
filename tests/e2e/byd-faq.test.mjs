import { test } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const base = process.env.BASE_URL ?? "http://localhost:3300";
const executablePath = process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";

for (const [locale, heading, showroom, finance, parts] of [
  ["mn", "BYD-ийн түгээмэл асуултууд", "BYD 4S шоурум хаана байдаг вэ?", "Санхүүжилтийн нөхцөлийг яаж мэдэх вэ?", "Засвар үйлчилгээ, оригинал сэлбэгийн талаар хаана хандах вэ?"],
  ["en", "BYD frequently asked questions", "Where is the BYD 4S showroom?", "How do I find out about financing?", "Where can I get service and genuine parts?"],
]) {
  test(`the ${locale} BYD lineup offers showroom, finance and parts answers without JavaScript`, async () => {
    const browser = await chromium.launch({ executablePath });
    try {
      const page = await browser.newPage({ viewport: { width: 375, height: 812 }, javaScriptEnabled: false });
      const response = await page.goto(`${base}/${locale}/brands/byd/`, { waitUntil: "domcontentloaded" });
      assert.equal(response.status(), 200);
      const faq = page.getByRole("region", { name: heading });
      assert.equal(await faq.count(), 1, "the brand page has a localized FAQ section");
      const lastModel = page.locator("#sealion-6");
      assert.ok((await lastModel.boundingBox()).y < (await faq.boundingBox()).y, "the FAQ follows the model lineup");

      const showroomQuestion = faq.getByText(showroom, { exact: true });
      const map = showroomQuestion.locator("..").getByRole("link", { name: locale === "mn" ? "Газрын зураг" : "Directions" });
      assert.equal(await map.isVisible(), false);
      await showroomQuestion.focus();
      await page.keyboard.press("Enter");
      assert.equal(await map.isVisible(), true);
      assert.equal(await map.getAttribute("href"), "https://maps.app.goo.gl/BkpbhfBnyKxKoxyM8");

      await faq.getByText(parts, { exact: true }).click();
      assert.equal(await faq.locator(`a[href="/${locale}/contact/?intent=parts&brand=byd#enquiry-heading"]`).isVisible(), true);
      await faq.getByText(finance, { exact: true }).click();
      const financeLink = faq.getByRole("link", { name: locale === "mn" ? "Санхүүжилт лавлах" : "Ask about financing" });
      await financeLink.click();
      assert.equal(new URL(page.url()).pathname, `/${locale}/contact/`);
      assert.equal(new URL(page.url()).search, "?intent=finance&brand=byd");
    } finally {
      await browser.close();
    }
  });
}
