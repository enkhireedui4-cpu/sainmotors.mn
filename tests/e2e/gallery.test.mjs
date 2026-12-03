import { test } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
const base=process.env.BASE_URL??"http://localhost:3300";
test("all eleven brand destinations are keyboard reachable at phone and desktop sizes",async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH??"C:/Program Files/Google/Chrome/Application/chrome.exe"});
 try {
 const page=await browser.newPage();
 for(const locale of ["mn","en"]) for(const width of [360,768,1440,1920]){
  await page.setViewportSize({width,height:900});await page.goto(base+"/"+locale+"/brands/");
  const links=page.locator("[data-brand-directory] a");assert.equal(await links.count(),11);
  for(const link of await links.all()){
   await link.focus();
   const box=await link.boundingBox();assert.ok(box&&box.width>48&&box.height>48);
   assert.equal(await link.evaluate(e=>e===document.activeElement),true);
   const name = await link.locator("h2").textContent();
   const slug = ({ "FAW BESTUNE": "bestune", "CHERY RELY": "rely", "FAW HONGQI": "hongqi" })[name] ?? name.toLowerCase();
   assert.equal(await link.getAttribute("href"), name === "JETOUR" ? "https://jetour.mn/" : name === "CHERY" ? "https://chery.mn/" : `/${locale}/brands/${slug}/`);
  }
 }
 } finally{await browser.close();}
});
test("brand index presents all eleven logos as direct destinations without hover activation",async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH??"C:/Program Files/Google/Chrome/Application/chrome.exe"});
 try{const page=await browser.newPage({viewport:{width:390,height:844}});
 await page.goto(base+"/en/brands/");assert.equal(await page.locator("[data-brand-directory] a").count(),11);
 assert.equal(await page.locator("[data-brand-directory] img[alt=\"\"]").count(),11);
 await page.locator('[data-brand-directory] a[href="/en/brands/soueast/"]').click();await page.waitForURL("**/en/brands/soueast/");
 assert.ok(await page.locator("main a[href^=tel]").count()>0);
 }finally{await browser.close();}
});

test("dragging over a model photo keeps the viewer open without selecting the image", async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe" });
  try {
    const page = await browser.newPage({ viewport: { width: 1505, height: 850 }, reducedMotion: "reduce" });
    const galleries = [
      { path: "riddara/rd6-4wd", trigger: '#riddara-rd6-4wd-gallery button[aria-haspopup="dialog"]' },
      { path: "soueast/s06", trigger: '#soueast-s06-gallery button[aria-haspopup="dialog"]' },
      { path: "bestune/t90", trigger: 'button[aria-label^="Enlarge photograph"]' },
    ];
    for (const { path, trigger } of galleries) {
      await page.goto(`${base}/en/brands/${path}/`);
      const opener = page.locator(trigger).first();
      await opener.click();
      const dialog = page.locator("dialog[open]");
      const image = dialog.locator("img").first();
      await image.evaluate(img => img.decode());
      const original = await image.getAttribute("src");
      const caption = await dialog.locator("p").boundingBox();
      const photo = await image.boundingBox();

      await page.mouse.move(caption.x + 6, caption.y + caption.height / 2);
      await page.mouse.down();
      await page.mouse.move(photo.x + photo.width * .8, photo.y + photo.height * .8, { steps: 12 });
      const selected = await image.evaluate(img => {
        const selection = window.getSelection();
        return !selection.isCollapsed && selection.rangeCount > 0 && selection.getRangeAt(0).intersectsNode(img);
      });
      await page.mouse.up();
      assert.equal(selected, false, `${path} selected the enlarged image`);
      assert.equal(await dialog.count(), 1, `${path} closed after an internal drag`);
      assert.equal(await image.evaluate(img => img.draggable), false);

      await page.keyboard.press("ArrowRight");
      await page.waitForFunction(src => document.querySelector("dialog[open] img")?.getAttribute("src") !== src, original);
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
      assert.ok(await opener.evaluate(button => document.activeElement === button));
    }
    await page.close();
  } finally {
    await browser.close();
  }
});
