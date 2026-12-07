import { before, after, test } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
const BASE = process.env.BASE_URL ?? "http://localhost:3300";
const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sainmotors.mn";
const BRANDS = ["soueast","byd","riddara","aito","212","bestune","rely","maxus","hongqi"];
const featuredNews = "news/mega-test-drive-summer-2026/";
const paths = ["","about/","brands/","services/","locations/","news/","contact/","privacy/",...BRANDS.map(s=>"brands/"+s+"/"), featuredNews, "news/mega-test-drive-6/", "news/byd-official-distributor-2025/"];
let browser;
before(async()=>{ browser=await chromium.launch({executablePath:process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe"}); });
after(async()=>{await browser?.close();});

test("every MN/EN page has one h1, canonical, reciprocal language links and review noindex",async()=>{
 const page=await browser.newPage();
 for(const locale of ["mn","en"]) for(const path of paths){
  const url=BASE+"/"+locale+"/"+path;
  const response=await page.goto(url);
  assert.equal(response.status(),200,url);
  assert.equal(await page.locator("h1").count(),1,url);
  assert.equal(await page.locator("html").getAttribute("lang"),locale,url);
  assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),SITE+"/"+locale+"/"+path,url);
  for(const language of ["mn","en"]) assert.equal(await page.locator('link[rel=alternate][hreflang="'+language+'"]').getAttribute("href"),SITE+"/"+language+"/"+path,url);
  assert.match(await page.locator('meta[name=robots]').getAttribute("content"),/noindex/,url);
 }
 await page.close();
});

test("all layouts fit 360, 390, 768, 1440 and 1920 and show no broken assets or runtime errors",async()=>{
 const page=await browser.newPage(); const errors=[];
 page.on("pageerror",e=>errors.push(e.message));page.on("console",m=>{if(m.type()==="error") errors.push(m.text());});
 for(const locale of ["mn","en"]) for(const width of [360,390,768,1440,1920]){
  await page.setViewportSize({width,height:900});
  for(const path of ["","brands/","brands/byd/","brands/soueast/","brands/hongqi/","about/","services/","contact/","privacy/","news/",featuredNews]){
   await page.goto(BASE+"/"+locale+"/"+path);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,locale+path+width);
   await page.locator("footer").scrollIntoViewIfNeeded();
   await page.waitForFunction(()=>[...document.images].every(i=>i.loading==="lazy"&&!i.complete || i.complete&&i.naturalWidth>0));
   const broken=await page.locator("img").evaluateAll(images=>images.filter(i=>i.complete&&i.naturalWidth===0).map(i=>i.src));
   assert.deepEqual(broken,[],locale+path+width);
  }
 }
 assert.deepEqual(errors,[]);await page.close();
});

test("native mobile menu supports Escape, return focus, real route selection and active section",async()=>{
 const page=await browser.newPage({viewport:{width:390,height:844}});
 await page.goto(BASE+"/en/");
 const button=page.getByRole("button",{name:"Menu",exact:true});await button.click();
 assert.equal(await page.locator("#mobile-menu").evaluate(d=>d.open),true);
 // aria-expanded follows the dialog's close event, so wait for it instead of reading it in the same tick.
 await page.keyboard.press("Escape");await page.waitForFunction(()=>{const b=document.querySelector(".menu-button");return b?.getAttribute("aria-expanded")==="false"&&b===document.activeElement;},null,{timeout:2000});
 assert.equal(await button.getAttribute("aria-expanded"),"false");assert.equal(await button.evaluate(b=>b===document.activeElement),true);
 await button.click();await page.locator("#mobile-menu").getByRole("link",{name:"Dealer network",exact:true}).click();
 await page.waitForURL("**/en/locations/");assert.equal(await page.locator("#mobile-menu").evaluate(d=>d.open),false);
 await page.close();
});

test("language switching retains every brand and news route",async()=>{
 const page=await browser.newPage({viewport:{width:1440,height:900}});
 for(const path of [...BRANDS.map(s=>"brands/"+s+"/"),featuredNews]){
  assert.equal((await page.goto(BASE+"/mn/"+path)).status(),200,path);
  await page.locator(".site-header__inner > .lang-switch a[lang=en]").click();
  await page.waitForURL(BASE+"/en/"+path);assert.equal(await page.locator("html").getAttribute("lang"),"en");
 }
 await page.close();
});

test("ready brand pages show model imagery and keep sales channels",async()=>{
 const page=await browser.newPage();
 for(const brand of BRANDS){
  await page.goto(BASE+"/mn/brands/"+brand+"/");
  assert.ok(await page.locator("main a[href^='tel:+976']").count()>0,brand);
  if (brand === "byd") {
   assert.equal(await page.locator('[data-brand-catalogue="byd"] [data-model] img').count(), 4);
  } else if (brand === "rely") {
   assert.ok(await page.locator(".r8-hero img").count()>0);
  } else if (brand === "hongqi") {
   const profile = page.locator("[data-hongqi-profile]");
   assert.ok(await profile.locator('img[src="/hongqi/e-hs9-tunnel.webp"]').count() > 0);
   assert.equal(await profile.getByRole("link", {name:"Hongqi Mongolia Facebook"}).getAttribute("href"), "https://www.facebook.com/HongqiMongolia1");
   assert.equal(await profile.getByRole("link", {name:"Sain Motors Instagram"}).getAttribute("href"), "https://www.instagram.com/sainmotors.mn/");
  } else if (brand === "bestune") {
   const lineup = page.locator('[data-brand-catalogue="bestune"]');
   assert.equal(await page.getByRole("heading", {level:1, name:/^FAW BESTUNE\s+\S/}).count(),1);
   assert.equal(await lineup.locator("[data-model] img").count(),5);
   assert.equal(await lineup.locator('[data-model] a[href*="/brands/bestune/"]').count(),5);
  } else {
   const catalogue = page.locator(`[data-brand-catalogue="${brand}"]`);
   assert.ok(await catalogue.locator(".brochure-card img").count()>0,brand);
   assert.ok(await catalogue.locator(".brochure-card .brochure-model-link[href]").count()>0,brand);
  }
 }
 await page.close();
});

test("unknown addresses return the bilingual 404 with working home routes",async()=>{
 const page=await browser.newPage();const response=await page.goto(BASE+"/does-not-exist/");
 assert.equal(response.status(),404);assert.equal(await page.locator("h1").count(),1);
 assert.equal(await page.locator('a[href="/mn/"]').count()>0,true);assert.equal(await page.locator('a[href="/en/"]').count()>0,true);
 await page.close();
});

test("Hongqi shows its title and social links on the banner and the logo below", async () => {
 const page = await browser.newPage();
 for (const [locale, width, height] of [["mn", 390, 760], ["en", 320, 568], ["mn", 1440, 768], ["en", 1920, 768]]) {
  await page.setViewportSize({width, height});
  await page.goto(BASE + "/" + locale + "/brands/hongqi/");
  const hero = page.getByRole("region", {name:"HONGQI", exact:true});
  const [banner, logo] = await hero.locator("img").all();
  const logoBox = await logo.boundingBox();
  const bannerBox = await banner.boundingBox();
  assert.ok(logoBox && bannerBox, locale + width);
  for (const item of [
   hero.getByRole("heading", {level:1}),
   hero.getByRole("link", {name:"Sain Motors Instagram"}),
   hero.getByRole("link", {name:"Hongqi Mongolia Facebook"}),
  ]) {
   const itemBox = await item.boundingBox();
   assert.ok(itemBox && itemBox.x >= bannerBox.x && itemBox.y >= bannerBox.y, locale + width);
   assert.ok(itemBox.x + itemBox.width <= bannerBox.x + bannerBox.width, locale + width);
   assert.ok(itemBox.y + itemBox.height <= bannerBox.y + bannerBox.height, locale + width);
  }
  assert.ok(logoBox.y >= bannerBox.y + bannerBox.height, locale + width);
  assert.ok(logoBox.y + logoBox.height <= height, locale + width);
  await logo.evaluate(image => image.decode());
  await hero.locator('a[href="#hongqi-about"]').click();
  assert.ok(page.url().endsWith("#hongqi-about"));
 }
 await page.close();
});
