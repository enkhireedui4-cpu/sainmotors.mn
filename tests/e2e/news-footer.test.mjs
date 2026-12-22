import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
const base = process.env.BASE_URL ?? 'http://localhost:3200';
const chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

test('news categories filter real stories and the footer works across languages and sizes', async () => {
  const browser = await chromium.launch({ executablePath: chrome, headless:true });
  try {
    const page = await browser.newPage({reducedMotion:'reduce'});
    for (const locale of ['en','mn']) for (const width of [320,390,768,900,1024,1440,1920]) {
      await page.setViewportSize({width,height:960});
      await page.goto(`${base}/${locale}/news/`,{waitUntil:'networkidle'});
      assert.equal(await page.locator('.news-directory__filters button').count(),5);
      if (width <= 768) {
        const row = page.locator('.news-directory__filters');
        const tops = await row.locator('button').evaluateAll(buttons => buttons.map(button => button.getBoundingClientRect().top));
        assert.equal(new Set(tops).size, 1, `${locale}/${width}: categories stay on one row`);
        assert.equal(await row.locator('[aria-pressed="true"]').evaluate(button => getComputedStyle(button).backgroundColor), 'rgb(255, 255, 255)');
      }
      assert.equal(await page.locator('.news-list article:visible').count(),18);
      assert.deepEqual(
        await page.locator('.news-list article').evaluateAll(cards => cards.slice(0,5).map(card => card.querySelector('time')?.dateTime)),
        ['2026-12-22', '2026-12-22', '2026-11-23', '2026-11-06', '2026-11-02'],
      );
      await page.locator('[data-news-category="guide"]').click();
      assert.equal(await page.locator('.news-list article:visible').count(),7);
      assert.equal(await page.locator('.news-list article:not([data-news-type="guide"]):visible').count(),0);
      await page.locator('[data-news-category="media"]').click();
      assert.equal(await page.locator('.news-list article:visible').count(),2);
      assert.equal(await page.locator('.news-directory__empty').count(),0);
      await page.locator('[data-news-category="csr"]').click();
      assert.equal(await page.locator('.news-list article:visible').count(),2);
      if (width <= 390) {
        assert.ok(await page.locator('.news-directory__band .page-band__extra').evaluate(row => row.scrollLeft > 0));
      }
      await page.locator('[data-news-category="news"]').click();
      assert.equal(await page.locator('.news-list article:visible').count(),7);
      const footerNav = page.locator('.corporate-footer nav');
      assert.equal(await footerNav.locator('a').count(),4);
      const blogLink = footerNav.getByRole('link', { name: locale === 'mn' ? 'Автомашины блог' : 'Car blog', exact:true });
      assert.equal(await blogLink.getAttribute('href'), `/${locale}/news/?category=guide`);
      assert.equal(await page.locator(`.corporate-footer a[href="/${locale}/brands/"]`).count(),0);
      const dealerLink=page.locator(`.corporate-footer nav a[href="/${locale}/locations/"]`);
      assert.equal(await dealerLink.textContent(),locale==='en'?'Dealer network':'Дилерийн сүлжээ');
      assert.equal(await page.locator('.corporate-footer').evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(0, 0, 0)');
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
      await page.locator('.corporate-footer__top').click();
      await page.waitForFunction(()=>scrollY<5);
      await blogLink.click();
      await page.waitForURL(`**/${locale}/news/?category=guide`);
      await page.locator('[data-news-category="guide"][aria-pressed="true"]').waitFor();
      assert.equal(await page.locator('.news-list article:visible').count(),7);
      await dealerLink.click();
      await page.waitForURL(`**/${locale}/locations/`);
    }
  } finally {await browser.close();}
});

test('car guide pages link to official model details and retain their localized article metadata', async () => {
  const browser = await chromium.launch({ executablePath: chrome, headless: true });
  try {
    const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 390, height: 960 } });
    for (const locale of ['mn', 'en']) {
      const path = `/${locale}/news/jetour-t1-t2-g700-212-buying-guide/`;
      const response = await page.goto(base + path);
      assert.equal(response.status(), 200);
      const article = page.locator('.news-feature');
      assert.ok(await article.locator('.news-feature__summary').isVisible());
      assert.ok(await article.locator('.news-feature__meta p').isVisible());
      const contentsLabel = locale === 'mn' ? 'Агуулга' : 'In this guide';
      assert.equal(await article.getByRole('navigation', { name: contentsLabel }).count(), 0);
      assert.equal(await article.locator('.news-feature__body > :first-child').getAttribute('class'), 'news-feature__reading');
      assert.equal(await article.getByRole('table').count(), 0);
      const comparison = article.locator('.news-guide-comparison .news-guide-model');
      assert.equal(await comparison.count(), 4);
      assert.equal(await comparison.locator('img').count(), 4);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
      const links = article.locator('.news-feature__links a');
      assert.deepEqual(await links.evaluateAll(items => items.map(link => link.getAttribute('href')).slice(0, 2)), [
        'https://jetour.mn/models', `/${locale}/brands/212/`,
      ]);
      assert.match(await links.last().getAttribute('href'), /medium\.com\/.*90bdba0cb8df$/);
      const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
      const jsonLd = await article.locator('script[type="application/ld+json"]').textContent();
      const graph = JSON.parse(jsonLd);
      assert.equal(graph['@type'], 'Article');
      assert.equal(graph.inLanguage, locale);
      assert.equal(graph.mainEntityOfPage, canonical);
      assert.equal(graph.description, await article.locator('.news-feature__summary').textContent());
      assert.match(graph.isBasedOn, /medium\.com\/.*90bdba0cb8df$/);
      assert.equal(graph.author.name, locale === 'mn' ? 'Б. Батсүрэн' : 'B. Batsuren');
      assert.equal(await article.locator('h1').textContent(), locale === 'mn'
        ? 'Jetour T1, T2, G700, BAW 212 харьцуулалт'
        : 'Jetour T1, T2, G700 & BAW 212 Comparison: Why Chinese SUVs Make Sense for Mongolia');
      assert.ok(await article.locator('.news-guide-original > :is(p, h2, h3)').count() >= (locale === 'mn' ? 20 : 18));
    }
  } finally {
    await browser.close();
  }
});

test('the homepage car blog leads to all seven localized guides', async () => {
  const browser = await chromium.launch({ executablePath: chrome });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 900 }, reducedMotion: 'reduce' });
    for (const locale of ['mn', 'en']) {
      await page.goto(`${base}/${locale}/`);
      const blog = page.getByRole('region', { name: locale === 'mn' ? 'Автомашины блог' : 'Car blog' });
      assert.equal(await page.locator('#home-car-blog + #home-services').count(), 1);
      assert.equal(await blog.locator('.news-card').count(), 3);
      const articleLink = blog.locator('.news-card').first();
      assert.match(await articleLink.getAttribute('href'), new RegExp(`^/${locale}/news/`));
      await articleLink.locator('img').scrollIntoViewIfNeeded();
      const image = await articleLink.locator('img').evaluate(async img => {
        await img.decode();
        return new URL(img.currentSrc).pathname;
      });
      assert.match(image, /^\/media\/news-guide-pickup-01-\d+\.webp$/);
      const row = blog.locator('.news-system-grid');
      const cards = row.locator('.news-card');
      const [first, second] = await cards.evaluateAll(links => links.map(link => link.getBoundingClientRect().toJSON()));
      const { width } = page.viewportSize();
      assert.equal(first.top, second.top);
      assert.ok(second.left > first.right && second.left < width && second.right > width);
      await articleLink.focus();
      await page.keyboard.press('Tab');
      await page.keyboard.press('Tab');
      assert.ok(await cards.last().evaluate(link => link === document.activeElement));
      await page.waitForFunction(() => {
        const row = document.querySelector('#home-car-blog .news-system-grid');
        const last = row.querySelector('article:last-child');
        return row.scrollLeft > 0 && last.getBoundingClientRect().right <= row.getBoundingClientRect().right;
      });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
      await blog.getByRole('link', { name: locale === 'mn' ? 'Бүх нийтлэл' : 'All car articles' }).click();
      await page.waitForURL(`**/${locale}/news/?category=guide`);
      await page.locator('[data-news-category="guide"][aria-pressed="true"]').waitFor();
      assert.equal(await page.locator('.news-list article:visible').count(), 7);
    }
  } finally {
    await browser.close();
  }
});

test('news card dates are readable below the photographs', async () => {
  const browser = await chromium.launch({ executablePath: chrome });
  try {
    const page = await browser.newPage();
    for (const locale of ['en', 'mn']) for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 960 });
      const listing = `${base}/${locale}/news/`;
      const article = `${listing}byd-official-distributor-2025/`;
      await page.goto(listing);
      const bydDate = page.locator(`.news-card[href="/${locale}/news/byd-official-distributor-2025/"] time`);
      assert.equal(await bydDate.getAttribute('datetime'), '2025-10-01');
      assert.equal(await bydDate.textContent(), locale === 'en' ? '1 Oct 2025' : '2025.10.01');
      for (const url of [listing, article]) {
        if (url !== listing) await page.goto(url);
        const dates = await page.locator('.news-card time').evaluateAll(times => times.map(time => {
          const card = time.closest('a');
          const media = card.querySelector('.news-card__media');
          let background;
          for (let element = time; element && !background; element = element.parentElement) {
            const color = getComputedStyle(element).backgroundColor;
            if (color.startsWith('rgb(')) background = color;
          }
          return {
            href: card.getAttribute('href'),
            inBody: card.querySelector('.news-card__body').contains(time),
            dateTop: time.getBoundingClientRect().top,
            photoBottom: media.getBoundingClientRect().bottom,
            foreground: getComputedStyle(time).color,
            background,
          };
        }));
        assert.ok(dates.length > 0, `Expected dated cards on ${url}`);
        for (const { href, inBody, dateTop, photoBottom, foreground, background } of dates) {
          assert.ok(inBody && dateTop >= photoBottom, `Expected the date below the photo on ${href} at ${width}px`);
          assert.ok(background, `Expected a solid date background on ${href}`);
          const levels = [foreground, background].map(relativeLuminance).sort((a, b) => b - a);
          const contrast = (levels[0] + 0.05) / (levels[1] + 0.05);
          assert.ok(contrast >= 4.5, `Date contrast on ${href} was ${contrast.toFixed(2)}:1`);
        }
      }
    }
  } finally {
    await browser.close();
  }
});

function relativeLuminance(color) {
  const [red, green, blue] = color.match(/\d+/g).map(value => {
    const channel = Number(value) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

test('news article text keeps a readable measure inside the full-width photo column', async () => {
  const browser = await chromium.launch({ executablePath: chrome });
  try {
    const page = await browser.newPage();
    for (const locale of ['en', 'mn']) for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 960 });
      await page.goto(`${base}/${locale}/news/byd-official-distributor-2025/`);
      await page.evaluate(async () => { await document.fonts.ready; });
      const { coverWidth, columnWidth, photoWidths, textBlocks } = await page.locator('.news-feature').evaluate(article => {
        const widthOf = element => element.getBoundingClientRect().width;
        const column = article.querySelector('.news-feature__body');
        const textBlocks = Array.from(column.querySelectorAll('.news-feature__section > :is(p, ul)'), block => {
          const lines = new Map();
          const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
          const range = new Range();
          while (walker.nextNode()) {
            const text = walker.currentNode;
            for (let index = 0; index < text.length; index++) {
              range.setStart(text, index);
              range.setEnd(text, index + 1);
              const rect = range.getBoundingClientRect();
              if (rect.width > 0) {
                const line = Math.round(rect.top);
                lines.set(line, (lines.get(line) ?? '') + text.data[index]);
              }
            }
          }
          const longestLine = Math.max(0, ...Array.from(lines.values(), line => line.trim().length));
          return { tag: block.tagName, pixels: widthOf(block), longestLine };
        });
        return {
          coverWidth: widthOf(article.querySelector('.news-feature__cover img')),
          columnWidth: widthOf(column),
          photoWidths: Array.from(column.querySelectorAll('.news-feature__photo img'), widthOf),
          textBlocks,
        };
      });
      assert.ok(photoWidths.length > 0, 'Expected in-article photographs');
      assert.ok(textBlocks.some(({ tag }) => tag === 'P') && textBlocks.some(({ tag }) => tag === 'UL'));
      assert.ok(Math.abs(columnWidth - coverWidth) < 1, 'Expected the body column to match the cover');
      assert.ok(photoWidths.every(photoWidth => Math.abs(photoWidth - coverWidth) < 1), 'Expected full-width in-article photographs');
      for (const { tag, pixels, longestLine } of textBlocks) {
        if (width === 1440) {
          assert.ok(coverWidth > 750, 'Expected the wide article photo column');
          assert.ok(pixels < coverWidth, `Expected ${locale} ${tag} to be narrower than the photos`);
          assert.ok(longestLine <= 80, `${locale} ${tag} wraps at ${longestLine} characters`);
        } else {
          assert.ok(Math.abs(pixels - coverWidth) < 1, `Expected ${locale} ${tag} to fill the mobile column`);
        }
      }
    }
  } finally {
    await browser.close();
  }
});
