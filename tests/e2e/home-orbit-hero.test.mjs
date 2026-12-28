import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { chromium } from "playwright-core";

const base = process.env.BASE_URL ?? "http://localhost:3300";
let browser;
before(async () => {
  browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: true });
});
after(async () => { await browser?.close(); });

async function waitForPlayingFilm(page, path) {
  await page.waitForFunction(expected => {
    const film = document.querySelector(".cinematic-hero__film");
    return film?.currentSrc && new URL(film.currentSrc).pathname === expected
      && film.videoWidth > 0 && film.currentTime > .1 && !film.paused
      && Number(getComputedStyle(film).opacity) > .9;
  }, path);
}

async function waitForFinishedLogo(page) {
  await page.waitForFunction(() => {
    const animations = document.querySelector(".cinematic-wordmark")?.getAnimations({ subtree: true });
    return animations?.length && animations.every(animation => animation.playState === "finished");
  }, null, { timeout: 8_000 });
}

test("the opening logo is the supplied Sain Motors artwork, still and after its animation", async () => {
  const supplied = readFileSync(new URL("../../assets/logos/sain-on-dark.svg", import.meta.url), "utf8");
  for (const reducedMotion of ["reduce", "no-preference"]) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion });
    try {
      await page.goto(base + "/en/", { waitUntil: "domcontentloaded" });
      if (reducedMotion === "no-preference") await waitForFinishedLogo(page);
      const logos = await page.evaluate(source => {
        const shown = document.querySelector(".cinematic-wordmark");
        const holder = document.createElement("div");
        holder.innerHTML = source.slice(source.indexOf("<svg"));
        const artwork = holder.firstElementChild;
        const { left, top, width, height } = shown.getBoundingClientRect();
        artwork.setAttribute("viewBox", shown.getAttribute("viewBox"));
        artwork.style.cssText = `position:fixed;left:${left}px;top:${top}px;width:${width}px;height:${height}px;overflow:visible`;
        document.body.append(artwork);
        const parts = svg => Array.from(svg.querySelectorAll("path, polygon"), part => {
          const box = part.getBoundingClientRect();
          const style = getComputedStyle(part);
          return {
            fill: style.fill, opacity: style.opacity, fillOpacity: style.fillOpacity,
            outlined: style.stroke !== "none" && style.strokeOpacity !== "0",
            box: [box.x, box.y, box.width, box.height].map(value => Math.round(value)).join(" "),
          };
        }).sort((a, b) => a.box.localeCompare(b.box));
        return { shown: parts(shown), artwork: parts(artwork) };
      }, supplied);
      assert.equal(logos.artwork.length, 10);
      assert.deepEqual(logos.shown, logos.artwork, reducedMotion);
    } finally { await page.close(); }
  }
});

test("the homepage heading carries the company name as text for search engines", async () => {
  for (const lang of ["mn", "en"]) {
    const html = await (await fetch(`${base}/${lang}/`)).text();
    const heading = html.match(/<h1[\s\S]*?<\/h1>/)[0];
    assert.equal(heading.replace(/<[^>]+>/g, "").trim(), "Sain Motors", lang);
  }
});

test("the opening logo plays while a slow connection is still waiting for the scripts", async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: "no-preference" });
  try {
    await page.route("**/*.js", () => {});
    await page.goto(base + "/mn/", { waitUntil: "commit" });
    await waitForFinishedLogo(page);
  } finally { await page.close(); }
});

test("mobile portrait and landscape keep the hero copy and touch controls inside the opening screen", async () => {
  const page=await browser.newPage({isMobile:true,hasTouch:true,reducedMotion:"reduce"});
  try {
    for(const locale of ["mn","en"]) for(const [width,height] of [[320,460],[320,568],[375,667],[393,700],[393,852],[430,932],[640,280],[667,375],[844,390]]) {
      await page.setViewportSize({width,height});
      await page.goto(base+"/"+locale+"/",{waitUntil:"networkidle"});
      const layout=await page.evaluate(()=>{
        const box=s=>document.querySelector(s).getBoundingClientRect().toJSON();
        return {
          header:box(".site-header"),hero:box(".home-orbit-hero"),title:box(".home-orbit-hero__title"),motto:box(".home-orbit-hero__motto"),link:box(".home-orbit-hero__discover"),
          media:box(".cinematic-hero__media"),fit:getComputedStyle(document.querySelector(".cinematic-hero__film")).objectFit,
          filmFilter:getComputedStyle(document.querySelector(".cinematic-hero__film")).filter,
          mottoAlignment:getComputedStyle(document.querySelector(".home-orbit-hero__motto")).textAlign,
          viewport:innerHeight,overflow:document.documentElement.scrollWidth>innerWidth+1,
        };
      });
      assert.equal(layout.fit,"cover");
      assert.equal(layout.filmFilter,"none");
      if (width < height) {
        assert.ok(layout.hero.bottom < layout.viewport - 40);
        assert.equal(layout.mottoAlignment,"center");
        assert.ok(layout.title.width <= 300 && layout.title.x >= 24);
      }
      assert.equal(layout.media.height,layout.hero.height);
      assert.ok(layout.title.top >= layout.header.bottom + 4, `${width}×${height}: logo ${layout.title.top}, header ${layout.header.bottom}`);
      assert.ok(layout.motto.top >= layout.title.bottom);
      assert.ok(layout.link.top >= layout.motto.bottom);
      assert.ok(Math.abs(layout.title.x + layout.title.width / 2 - width / 2) < 1);
      assert.ok(Math.abs(layout.link.x + layout.link.width / 2 - width / 2) < 1);
      assert.ok(layout.link.bottom<=layout.hero.bottom-8);
      assert.ok(layout.link.width>=44&&layout.link.height>=44);
      assert.equal(layout.overflow,false);
    }
  }finally{await page.close();}
});

test("a touch phone plays the showroom film in portrait and landscape", async () => {
  const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2,reducedMotion:"no-preference"});
  try {
    const requests = new Set();
    page.on("request",request => requests.add(new URL(request.url()).pathname));
    await page.goto(base+"/mn/",{waitUntil:"domcontentloaded"});
    const artwork=await page.locator(".cinematic-hero__media img").evaluate(async img=>{
      await img.decode();
      return new URL(img.currentSrc).pathname;
    });
    assert.equal(artwork,"/art/showroom-film-portrait.webp");
    assert.equal(requests.has("/art/showroom-film.webp"), false);
    await waitForPlayingFilm(page, "/video/hero/showroom-film-portrait.mp4");
    assert.equal(requests.has("/video/hero/showroom-film.mp4"), false);
    assert.equal(await page.getByRole("heading",{level:1,name:"Sain Motors",exact:true}).count(),1);
    const pauseVideo = page.getByRole("button", { name: "Видеог түр зогсоох", exact: true });
    assert.equal(await pauseVideo.isVisible(), true);
    assert.equal(await pauseVideo.innerText(), "Түр зогсоох");
    await pauseVideo.tap();
    assert.ok(await page.locator(".cinematic-hero__film").evaluate(film => film.paused));
    const playVideo = page.getByRole("button", { name: "Видеог тоглуулах", exact: true });
    assert.equal(await playVideo.innerText(), "Тоглуулах");
    await playVideo.tap();
    await waitForPlayingFilm(page, "/video/hero/showroom-film-portrait.mp4");
    await page.getByRole("button",{name:"Цэс",exact:true}).click();
    assert.equal(await page.locator("#mobile-menu").isVisible(),true);
    await page.keyboard.press("Escape");
    await page.setViewportSize({ width: 844, height: 390 });
    await page.waitForFunction(() => {
      const poster = document.querySelector(".cinematic-hero__media img");
      return poster.currentSrc.endsWith("/art/showroom-film.webp") && poster.complete;
    });
    await waitForPlayingFilm(page, "/video/hero/showroom-film-mobile.mp4");
    assert.equal([...requests].some(path => /sain-earth|home-automotive-studio/.test(path)), false);
  }finally{await page.close();}
});

test("without JavaScript the official Sain Motors logo, artwork and readable header remain available", async () => {
  const page=await browser.newPage({javaScriptEnabled:false,viewport:{width:1440,height:1000}});
  try {
    const films=[];
    page.on("request",r=>{if(new URL(r.url()).pathname.endsWith(".mp4"))films.push(r.url());});
    await page.goto(base+"/en/",{waitUntil:"networkidle"});
    assert.ok(await page.locator(".site-header .site-logo").isVisible());
    assert.match(await page.locator(".site-header .site-logo").evaluate(el=>getComputedStyle(el).backgroundImage), /sain-on-dark/);
    assert.ok(await page.getByRole("heading",{level:1,name:"Sain Motors",exact:true}).isVisible());
    assert.equal(await page.locator(".cinematic-hero__media").evaluate(el=>getComputedStyle(el).transform),"none");
    assert.equal(await page.locator(".site-header").evaluate(el=>getComputedStyle(el).backgroundColor),"rgb(0, 0, 0)");
    assert.ok(await page.locator(".cinematic-hero__media img").evaluate(img=>img.complete&&img.naturalWidth>0));
    assert.deepEqual(films,[]);
  }finally{await page.close();}
});

test("the home header overlays the artwork transparently and becomes solid below it", async () => {
  const page=await browser.newPage({reducedMotion:"reduce"});
  try {
    for(const width of [1440,390]) {
      await page.setViewportSize({width,height:1000});
      await page.goto(base+"/en/",{waitUntil:"networkidle"});
      const initial=await page.locator(".site-header").evaluate(el=>({background:getComputedStyle(el).backgroundColor,position:getComputedStyle(el).position}));
      assert.equal(initial.background,"rgba(0, 0, 0, 0)");
      assert.equal(initial.position,"fixed");
      assert.equal((await page.locator(".home-orbit-hero").boundingBox()).y,0);
      await page.locator(".orbit-services").evaluate(el=>el.scrollIntoView({behavior:"instant",block:"start"}));
      await page.waitForFunction(()=>getComputedStyle(document.querySelector(".site-header")).backgroundColor==="rgb(255, 255, 255)");
      assert.equal((await page.locator(".site-header").boundingBox()).y,0);
    }
  } finally {await page.close();}
});

test("the desktop hero exposes its motto and brand link during the wordmark animation", async () => {
  const page = await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:"no-preference"});
  try {
    await page.goto(base + "/en/",{waitUntil:"domcontentloaded"});
    const image = page.locator(".cinematic-hero__media img");
    assert.equal(await image.getAttribute("src"),"/art/showroom-film.webp");
    const identity = page.locator(".home-orbit-hero__identity");
    await page.waitForFunction(() => document.querySelector(".cinematic-hero")?.dataset.motion === "running");
    assert.ok(await identity.locator(".cinematic-wordmark").evaluate(el => el.getAnimations({ subtree: true }).length > 0));
    const foot = page.locator(".home-orbit-hero__foot");
    const copyAtStart = await foot.evaluate(el => {
      for (const animation of el.getAnimations({ subtree: true })) {
        animation.pause();
        animation.currentTime = 0;
      }
      return [".home-orbit-hero__motto", ".home-orbit-hero__discover"].map(selector => {
        const { visibility, opacity } = getComputedStyle(el.querySelector(selector));
        return { visibility, opacity };
      });
    });
    assert.deepEqual(copyAtStart, [{ visibility: "visible", opacity: "1" }, { visibility: "visible", opacity: "1" }]);
    await foot.locator(".home-orbit-hero__discover").click({ trial: true, timeout: 2_000 });
    await foot.evaluate(async el => {
      const animations = el.getAnimations({ subtree: true });
      for (const animation of animations) animation.play();
      await Promise.all(animations.map(animation => animation.finished));
    });
    assert.ok(await identity.getByText("A new car for Mongolians", { exact:true }).isVisible());
    const heading = await page.getByRole("heading",{level:1,name:"Sain Motors",exact:true}).boundingBox();
    const link = await page.locator(".home-orbit-hero__discover").boundingBox();
    assert.ok(Math.abs(heading.x + heading.width / 2 - 720) < 1);
    assert.ok(Math.abs(link.x + link.width / 2 - 720) < 1 && link.y > heading.y + heading.height);
    await image.evaluate(img=>img.decode());
    await waitForPlayingFilm(page, "/video/hero/showroom-film.mp4");
    const film = page.locator(".cinematic-hero__film");
    assert.ok(await film.evaluate(el => el.muted && el.playsInline && el.loop && !el.controls));
  } finally {await page.close();}
});

test("the Sain Motors opening shows the static wordmark and links to the localized model catalogue under reduced motion", async () => {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  try {
    for (const locale of ["en", "mn"]) {
      const mediaRequests = [];
      const collect = request => { if (new URL(request.url()).pathname.endsWith(".mp4")) mediaRequests.push(request.url()); };
      page.on("request", collect);
      await page.goto(base + "/" + locale + "/", { waitUntil: "networkidle" });
      assert.equal(await page.locator(".home-orbit-hero").count(), 1);
      assert.equal(await page.locator("h1").count(), 1);
      assert.equal(await page.locator(".home-video-hero, .home-brands, .brand-spotlight").count(), 0);
      assert.ok(await page.locator(".cinematic-hero__media img").evaluate(img=>img.complete&&img.naturalWidth>0));
      assert.deepEqual(mediaRequests, []);
      assert.equal(await page.locator(".home-orbit-hero button").count(), 0);
      assert.ok(await page.getByRole("heading",{level:1,name:"Sain Motors",exact:true}).isVisible());
      assert.equal(await page.locator(".home-orbit-hero").getByText(/car sales and|автомашины худалдаа/i).count(), 0);
      assert.equal(await page.locator(".cinematic-wordmark").evaluate(el => el.getAnimations({ subtree: true }).length), 0);
      assert.doesNotMatch(await page.locator(".home-orbit-hero").innerText(), /distributor|дистрибьютор/i);
      assert.match(await page.locator("#home-company .orbit-statement").innerText(), /11/);
      const discover = page.locator(".home-orbit-hero__discover");
      assert.equal(await discover.getAttribute("href"), `/${locale}/brochures/`);
      assert.equal(await discover.innerText(), locale === "en" ? "Browse cars" : "Автомашин үзэх");
      await discover.click();
      await page.waitForURL(base + `/${locale}/brochures/`);
      await page.locator("#brochure-models-heading").waitFor({ state: "visible" });
      page.off("request", collect);
    }
  } finally { await page.close(); }
});

test("a phone with data saving enabled shows the poster without downloading a film", async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: "no-preference" });
  try {
    await page.addInitScript(() => {
      Object.defineProperty(navigator.connection, "saveData", { get: () => true });
    });
    const films = [];
    page.on("request", request => {
      const path = new URL(request.url()).pathname;
      if (path.endsWith(".mp4")) films.push(path);
    });
    await page.goto(base + "/en/", { waitUntil: "networkidle" });
    await page.waitForFunction(() => document.querySelector(".cinematic-hero")?.dataset.motion === "reduced");
    await waitForFinishedLogo(page);
    const poster = page.locator(".cinematic-hero__media img");
    assert.equal(await poster.evaluate(async img => {
      await img.decode();
      return new URL(img.currentSrc).pathname;
    }), "/art/showroom-film-portrait.webp");
    assert.deepEqual(films, []);
  } finally { await page.close(); }
});

test("a phone on a slow connection keeps the poster until the visitor asks for the film", async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: "no-preference" });
  try {
    await page.addInitScript(() => {
      Object.defineProperty(navigator.connection, "effectiveType", { get: () => "3g" });
    });
    const films = [];
    page.on("request", request => {
      const path = new URL(request.url()).pathname;
      if (path.endsWith(".mp4")) films.push(path);
    });
    await page.goto(base + "/mn/", { waitUntil: "networkidle" });
    const playVideo = page.getByRole("button", { name: "Видеог тоглуулах", exact: true });
    await playVideo.waitFor();
    assert.deepEqual(films, []);
    await playVideo.tap();
    await waitForPlayingFilm(page, "/video/hero/showroom-film-portrait.mp4");
  } finally { await page.close(); }
});

test("the old company and service blocks are replaced by the reference statement, facts and photographic services", async () => {
  const page = await browser.newPage({viewport:{width:390,height:844},reducedMotion:"reduce"});
  try {
    for (const locale of ["mn","en"]) {
      await page.goto(base + "/" + locale + "/", {waitUntil:"networkidle"});
      assert.equal(await page.locator(".editorial-split, .company-facts-grid, .home-service-list").count(), 0);
      assert.equal(await page.locator("#home-company .orbit-statement").count(), 1);
      assert.equal(await page.locator(".orbit-photo-strip img").count(), 4);
      assert.deepEqual(await page.locator(".orbit-facts dd").allTextContents(), ["11","7","2","3"]);
      const brandHeading = locale === "mn"
        ? "Бид дараах 11 автомашины брэндтэй хамтран ажилладаг."
        : "We work with the following 11 automotive brands.";
      const brands = page.getByRole("region", { name: brandHeading, exact: true });
      assert.equal(await page.getByText(brandHeading, { exact: true }).count(), 1, locale);
      assert.equal(await brands.getByRole("heading", { name: brandHeading, exact: true }).isVisible(), true);
      const brandList = brands.getByRole("list");
      assert.equal(await brandList.getByRole("listitem").count(), 11);
      const brandLinks = await brandList.getByRole("link").evaluateAll(links => links.map(link => link.getAttribute("href")));
      assert.deepEqual(brandLinks.sort(), [
        ...["212", "aito", "bestune", "byd", "hongqi", "maxus", "rely", "riddara", "soueast"].map(brand => `/${locale}/brands/${brand}/`),
        "https://chery.mn/",
        "https://jetour.mn/",
      ]);
      const services = page.locator(".orbit-service-card");
      assert.equal(await services.count(), 4);
      for (const card of await services.all()) {
        const href = await card.getAttribute("href");
        assert.match(href, new RegExp("^/" + locale + "/services/#service-"));
      }
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false);
    }
  } finally { await page.close(); }
});

test("the opening remains legible on phone, tablet and desktop under reduced motion", async () => {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  try {
    for (const [width, height] of [[360, 800], [390, 844], [768, 1024], [1440, 1000], [844, 390]]) {
      await page.setViewportSize({ width, height });
      await page.goto(base + "/en/", { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false);
      const hero = await page.locator(".home-orbit-hero").boundingBox();
      const title = await page.locator(".home-orbit-hero__title").boundingBox();
      assert.ok(title.width > 140 && title.y + title.height <= hero.y + hero.height + 1);
      assert.ok(hero.y + hero.height <= height + 1);
      assert.ok(title.x >= 0 && title.x + title.width <= width + 1);
      assert.equal(await page.locator(".cinematic-hero").getAttribute("data-motion"), "reduced");
      assert.equal(await page.locator(".cinematic-hero").evaluate(el => el.getAnimations({subtree:true}).filter(a=>a.playState === "running").length), 0);
    }
  } finally { await page.close(); }
});

test("the homepage service cards open directly and stay readable on a narrow phone", async () => {
  const page = await browser.newPage({ viewport: { width: 320, height: 760 }, isMobile: true, hasTouch: true, reducedMotion: "reduce" });
  try {
    for (const locale of ["mn", "en"]) {
      await page.goto(`${base}/${locale}/#home-services`);
      const section = page.locator("#home-services");
      assert.equal(await section.count(), 1, locale);
      const cards = section.locator(".orbit-service-card");
      assert.deepEqual(await cards.evaluateAll(nodes => nodes.map(node => node.getAttribute("href"))),
        ["sales", "financing", "after-sales", "repair"].map(service => `/${locale}/services/#service-${service}`));
      const layout = await section.evaluate(node => ({
        columns: getComputedStyle(node.querySelector(".orbit-services__grid")).gridTemplateColumns.split(" ").length,
        labels: Array.from(node.querySelectorAll(".orbit-service-card__label h3"), label => label.scrollWidth <= label.clientWidth),
        overflow: document.documentElement.scrollWidth > innerWidth,
      }));
      assert.deepEqual(layout, { columns: 2, labels: [true, true, true, true], overflow: false }, locale);
    }
  } finally { await page.close(); }
});

test("the hero film only autoplays on screen and respects a manual pause", async () => {
  const page = await browser.newPage({ viewport: {width:1440,height:1000}, reducedMotion:"no-preference" });
  try {
    await page.goto(base + "/en/", {waitUntil:"networkidle"});
    await waitForPlayingFilm(page, "/video/hero/showroom-film.mp4");
    await page.locator("#home-company").evaluate(el => el.scrollIntoView({block:"start"}));
    await page.waitForFunction(() => document.querySelector(".cinematic-hero")?.dataset.motion === "paused");
    assert.ok(await page.locator(".cinematic-hero__film").evaluate(film => film.paused));
    await page.evaluate(() => window.scrollTo(0,0));
    await waitForPlayingFilm(page, "/video/hero/showroom-film.mp4");
    const pauseVideo = page.getByRole("button", { name: "Pause video", exact: true });
    assert.equal(await pauseVideo.isVisible(), true);
    await pauseVideo.press("Enter");
    const film = page.locator(".cinematic-hero__film");
    assert.ok(await film.evaluate(video => video.paused && getComputedStyle(video).opacity === "1"));
    await page.locator("#home-company").evaluate(el => el.scrollIntoView({ block: "start" }));
    await page.waitForFunction(() => document.querySelector(".cinematic-hero")?.dataset.motion === "paused");
    await page.evaluate(() => window.scrollTo(0,0));
    await page.waitForFunction(() => document.querySelector(".cinematic-hero")?.dataset.motion === "running");
    assert.ok(await film.evaluate(video => video.paused));
    const playVideo = page.getByRole("button", { name: "Play video", exact: true });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForFunction(() => document.querySelector(".cinematic-hero")?.dataset.motion === "reduced");
    await playVideo.waitFor({ state: "hidden" });
    assert.equal(await film.getAttribute("src"), null);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.waitForFunction(() => document.querySelector(".cinematic-hero")?.dataset.motion === "running");
    await playVideo.waitFor({ timeout: 2_000 });
    assert.ok(await film.evaluate(video => video.paused));
    await playVideo.press("Enter");
    await waitForPlayingFilm(page, "/video/hero/showroom-film.mp4");
  } finally { await page.close(); }
});

test("a tablet held upright plays the upright film", async () => {
  const page = await browser.newPage({ viewport: { width: 820, height: 1180 }, isMobile: true, hasTouch: true, reducedMotion: "no-preference" });
  try {
    await page.goto(base + "/mn/", { waitUntil: "domcontentloaded" });
    assert.equal(await page.locator(".cinematic-hero__media img").evaluate(async img => {
      await img.decode();
      return new URL(img.currentSrc).pathname;
    }), "/art/showroom-film-portrait.webp");
    await waitForPlayingFilm(page, "/video/hero/showroom-film-portrait.mp4");
  } finally { await page.close(); }
});

test("the showroom film starts over by itself and only stops when the visitor stops it", async () => {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" });
  try {
    await page.goto(base + "/mn/", { waitUntil: "domcontentloaded" });
    await waitForPlayingFilm(page, "/video/hero/showroom-film.mp4");
    const film = page.locator(".cinematic-hero__film");
    for (let round = 0; round < 2; round++) {
      await film.evaluate(video => { video.currentTime = video.duration - .3; });
      await page.waitForFunction(() => {
        const video = document.querySelector(".cinematic-hero__film");
        return video.currentTime > .5 && video.currentTime < 5 && !video.paused;
      }, null, { timeout: 8_000 });
    }
    await page.getByRole("button", { name: "Видеог түр зогсоох", exact: true }).click();
    const stoppedAt = await film.evaluate(video => video.currentTime);
    await page.waitForTimeout(1_000);
    assert.equal(await film.evaluate(video => video.currentTime), stoppedAt);
  } finally { await page.close(); }
});

test("live motion preferences and navigation restore the correct header appearance", async () => {
  const page = await browser.newPage({viewport:{width:390,height:844},reducedMotion:"no-preference"});
  try {
    await page.goto(base + "/en/", {waitUntil:"networkidle"});
    await page.waitForFunction(() => document.querySelector(".cinematic-hero")?.dataset.motion === "running");
    assert.equal(await page.locator('.site-header__inner > .lang-switch a').evaluate(el => getComputedStyle(el).color), "rgb(198, 198, 198)");
    await page.emulateMedia({reducedMotion:"reduce"});
    await page.waitForFunction(() => document.querySelector(".cinematic-hero")?.dataset.motion === "reduced");
    await page.emulateMedia({reducedMotion:"no-preference"});
    await page.waitForFunction(() => document.querySelector(".cinematic-hero")?.dataset.motion === "running");
    await page.locator(".orbit-services").evaluate(el => el.scrollIntoView({behavior:"instant",block:"start"}));
    await page.waitForFunction(() => document.body.dataset.orbitScrolled === "true");
    await page.waitForFunction(() => getComputedStyle(document.querySelector(".site-header")).backgroundColor === "rgb(255, 255, 255)");
    assert.equal(await page.locator(".site-header").evaluate(el => getComputedStyle(el).backgroundColor), "rgb(255, 255, 255)");
    await page.getByRole("button",{name:"Menu",exact:true}).click();
    assert.equal(await page.locator(".mobile-menu").evaluate(el => getComputedStyle(el).getPropertyValue("--focus").trim()), "#e20a17");
    await page.locator("#mobile-menu nav").getByRole("link",{name:"Services",exact:true}).click();
    await page.waitForURL("**/en/services/");
    await page.waitForFunction(() => !document.body.hasAttribute("data-orbit-scrolled"));
    assert.equal(await page.locator(".site-header").evaluate(el => getComputedStyle(el).backgroundColor), "rgb(255, 255, 255)");
  } finally { await page.close(); }
});
