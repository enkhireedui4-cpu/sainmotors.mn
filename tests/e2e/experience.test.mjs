import { test } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
const base=process.env.BASE_URL??"http://localhost:3300";
test("news links open the published festival report and leave withdrawn reports unavailable",async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH??"C:/Program Files/Google/Chrome/Application/chrome.exe"});
 try{
 const page=await browser.newPage();const videos=[];page.on("request",r=>{if(r.url().includes("/video/"))videos.push(r.url());});
 await page.goto(base+"/en/news/");
 assert.equal(await page.locator('main a:is([href$="/mega-test-drive-7/"],[href$="/mega-test-drive-8/"])').count(),0);
 await page.locator('.news-card[href="/en/news/mega-test-drive-6/"]').click();
 await page.waitForURL("**/mega-test-drive-6/");
 assert.match(await page.locator("h1").textContent(),/MEGA TEST DRIVE 6/);
 assert.match(await page.locator("main").textContent(),/Baruun-Urt/);
 assert.equal(await page.locator("main video").count(),0);
 assert.deepEqual(videos,[]);
 for(const edition of [7,8]){
  const response=await page.goto(`${base}/en/news/mega-test-drive-${edition}/`);
  assert.equal(response.status(),404);
 }
 }finally{await browser.close();}
});
test("services keep static readable source coverage and a real training photo grid",async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH??"C:/Program Files/Google/Chrome/Application/chrome.exe"});
 try{const page=await browser.newPage({viewport:{width:390,height:844}});
 await page.goto(base+"/en/services/");
 assert.equal(await page.locator(".service").count(),4);assert.equal(await page.locator(".service-photo-grid img").count(),6);
 assert.equal(await page.locator("#service-repair").count(),1);assert.equal(await page.locator("#service-centre").count(),1);
 assert.equal(await page.locator(".hscroll,canvas").count(),0);
 }finally{await browser.close();}
});
