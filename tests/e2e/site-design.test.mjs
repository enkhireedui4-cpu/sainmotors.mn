import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
const base = process.env.BASE_URL ?? 'http://localhost:3300';
const executablePath = process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';

test('supporting pages give readable introductions and real onward routes in both languages', async () => {
  const browser = await chromium.launch({ executablePath, headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
    page.setDefaultTimeout(5000);
    for (const locale of ['mn', 'en']) for (const route of ['about', 'brands', 'services', 'locations', 'news']) {
      await page.goto(`${base}/${locale}/${route}/`);
      const arrival = { brands: '.brand-directory', locations: '.network-hero' }[route] ?? '.page-band';
      await page.locator(`${arrival} h1`).waitFor();
      assert.equal(await page.locator('h1').count(), 1);
      assert.equal(await page.locator(route === 'brands' ? `.site-header .site-logo[href='/${locale}/']` : `${arrival} a[href='/${locale}/']`).count(), 1);
      if (route === 'locations') {
        assert.equal(await page.locator('.network-city').count(), 3);
        assert.equal(await page.locator('.location-directory__row').count(), 8);
      } else {
        assert.equal(await page.locator(arrival).evaluate(el => getComputedStyle(el).backgroundColor), 'rgb(0, 0, 0)');
        assert.ok(await page.locator(`a[href='/${locale}/locations/']`).count() > 0);
      }
      const heading = await page.locator(`${arrival} h1`).boundingBox();
      assert.ok(heading.y >= 0 && heading.height > 20);
    }
  } finally { await browser.close(); }
});

test('homepage keeps its global header and onward routes around the new Sain Motors composition', async () => {
  const browser=await chromium.launch({executablePath,headless:true});
  try {
    const page=await browser.newPage({reducedMotion:'reduce'});
    for(const locale of ['mn','en']) for(const width of [360,720,921,1440,1920]) {
      await page.setViewportSize({width,height:1000});
      await page.goto(base+'/'+locale+'/', { waitUntil: 'domcontentloaded' });
      await page.evaluate(()=>document.fonts.ready);
      assert.equal(await page.locator('.home-orbit-hero').count(),1);
      assert.equal(await page.locator('.cinematic-hero__media img').count(),1);
      assert.equal(await page.locator('.site-header .site-logo').getAttribute('href'),'/'+locale+'/');
      assert.equal(await page.locator('.site-header__inner > .lang-switch').isVisible(),true);
      assert.equal(await page.locator('.site-nav a[href="/'+locale+'/about/"]').count(),1);
      assert.equal(await page.locator('.corporate-home a[href="/'+locale+'/services/"]').count(),1);
      assert.equal(await page.locator('.site-nav a[href="/'+locale+'/news/"]').count(),1);
      assert.equal(await page.locator('.orbit-service-card').count(),4);
      assert.equal(await page.locator('.journey-strip').count(),0);
      assert.equal(await page.locator('.home-brands .brand-panel a').count(),0);
      assert.equal(await page.locator('.home-brands .brand-panel__description').count(),0);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
    }
  } finally {await browser.close();}
});
