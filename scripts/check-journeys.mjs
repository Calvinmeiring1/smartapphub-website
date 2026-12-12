// npm run build && node scripts/check-journeys.mjs [optional screenshot folder]
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import * as puppeteer from "puppeteer";
import {preview} from "vite";

const output = process.argv[2];
if (output) await fs.mkdir(output, {recursive:true});
const routes = JSON.parse(await fs.readFile(".artifacts/public-routes.json","utf8"));
const server = await preview({plugins:[{
  name:"prerendered-paths",
  configurePreviewServer(server) {
    server.middlewares.use((req,_res,next)=>{
      if (routes.includes(req.url) && req.url !== "/") req.url += "/index.html";
      next();
    });
  }
}],preview:{host:"127.0.0.1",port:4190,strictPort:true,open:false}});
const base = "http://127.0.0.1:4190";
const wait = ms => new Promise(resolve=>setTimeout(resolve,ms));
const browser = await puppeteer.launch({channel:"chrome"});
try {
  for (const width of [390,1440,360]) {
    const page = await browser.newPage();
    const mobile = width < 768;
    const errors = [];
    if(width===360) await page.setUserAgent("Mozilla/5.0 (Linux; Android 14; SM-S921B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36");
    await page.setBypassServiceWorker(true);
    await page.setRequestInterception(true);
    page.on("request", r => r.url().startsWith(base+"/") && r.method()==="GET" ? r.continue() : r.abort());
    page.on("pageerror",e=>errors.push(e.message));
    if(width===390) await page.emulate(puppeteer.KnownDevices["iPhone 13"]);
    else await page.setViewport({width,height:mobile?700:900,hasTouch:mobile,isMobile:mobile});
    const motion = value=>page.emulateMediaFeatures([{name:"prefers-reduced-motion",value}]);
    await motion("no-preference");
    const shot = async name=>{if(output) await page.screenshot({path:output+"/"+width+"-"+name+".png"})};
    const open = async path=>{
      const response = await page.goto(base+path,{waitUntil:"domcontentloaded"});
      if(response) assert([200,304].includes(response.status()),path);
      await page.waitForFunction(()=>document.querySelector("main h1") && !document.querySelector('main [role="status"]')?.textContent.includes("Loading"));
      await page.evaluate(()=>document.fonts.ready);
      await wait(350);
    };
    const click = async selector=>{
      await page.waitForSelector(selector,{visible:true,timeout:4000});
      if(mobile) await page.tap(selector); else await page.click(selector);
    };
    const aligned = async hash=>{
      await wait(1450);
      const top = await page.$eval(hash,e=>e.getBoundingClientRect().top);
      console.log(width,hash,top);
      const atEnd = await page.evaluate(()=>scrollY+innerHeight>=document.documentElement.scrollHeight-1);
      assert(page.url().endsWith(hash) && top>=73 && (top<140 || (hash==="#download" && atEnd)),hash);
    };
    await open("/sitters");
    await wait(5000);
    await shot("sitters");
    const video = "[data-background-preference] video";
    assert(await page.$eval(video,v=>v.currentTime>0 && getComputedStyle(v).objectFit==="cover" && v.videoWidth/v.videoHeight===16/9));
    await click('main a[href="#how-it-works"]');
    await aligned("#how-it-works");
    await wait(2800);
    await aligned("#how-it-works");
    await shot("steps");
    await click('[aria-label="Pause background animation"]');
    assert(await page.$eval(video,v=>v.paused));
    await click('[aria-label="Play background animation"]');
    if(mobile){
      await page.$eval(video,v=>v.currentTime=24);
      await wait(500);
      assert.equal(await page.$eval(video,v=>getComputedStyle(v).objectPosition),"25% 50%");
      await click('summary[aria-label="Toggle menu"]');
      await click('#mobile-menu a[href$="#download"]');
      await aligned("#download");
    }
    await open("/");
    await wait(800);
    await shot("home");
    await click('main a[href="#selected-work"]');
    await aligned("#selected-work");
    await open("/sitters#download");
    await aligned("#download");
    const stores=await page.$$eval("#download a",links=>links.map(a=>[a.href,a.getBoundingClientRect().bottom<=innerHeight]));
    assert(stores.length===2 && stores.every(x=>x[1]) && stores[0][0].includes("com.smartapphub.thesitters") && stores[1][0].includes("6813810656"));
    if(width===360) {assert.deepEqual(errors,[]);await page.close();continue}
    await motion("reduce");
    await open("/sitters");
    assert.equal(await page.$(video),null);
    await click('main a[href="#download"]');
    await aligned("#download");
    await open("/terms#section-5");
    await aligned("#section-5");
    await open("/privacy");
    await click('main a[href="#website-enquiries"]');
    await aligned("#website-enquiries");
    await open("/buy-mini-app");
    await shot("mini");
    for(const name of ["Preview VowVault","Preview Weddara"]){
      const el=await page.evaluateHandle(label=>{
        const buttons=[...document.querySelectorAll("main button")];
        const preview=buttons.find(b=>b.innerText.includes(label));
        const buy=buttons.find(b=>b.innerText.includes("Get the wedding bundle"));
        return preview.getBoundingClientRect().top<buy.getBoundingClientRect().top?preview:null;
      },name);
      await el.click();
      await page.waitForSelector('[role="dialog"]',{timeout:3500});
      await page.keyboard.press("Escape");await wait(250);
    }
    await open("/contact");
    await shot("contact");
    assert.equal(await page.$eval("#app-interest",el=>el.value),"");
    await page.type("#app-name","Test example");
    await page.type("#app-email","test@example.invalid");
    await page.select("#app-interest","Graphic Design");
    assert(await page.$eval("form",f=>f.checkValidity()));
    if(!mobile){
      await click('nav[aria-label="Main"] summary');
      await click('nav[aria-label="Main"] a[href="/commission"]');
      await page.waitForSelector('main a[href="#estimator"]');
      await click('main a[href="#estimator"]');
      await aligned("#estimator");
    }
    await open("/blog");
    await page.click('button[aria-pressed="false"]');
    assert.equal(await page.$$eval("main h2",els=>new Set(els.map(e=>e.previousElementSibling.innerText)).size),1);
    for(const path of routes){
      await open(path);
      const issues=await page.evaluate(()=>{
        const result=[];
        if(document.documentElement.scrollWidth>innerWidth) result.push("overflow");
        for(const a of document.querySelectorAll("a[href]")){
          if(a.pathname===location.pathname&&a.hash&&!document.getElementById(a.hash.slice(1))) result.push(a.hash);
        }
        if(!document.querySelector('meta[property="og:image"]').content.includes("/social/"))result.push("image");
        return result;
      });
      assert.deepEqual(issues,[],path+" "+issues);
      if(path==="/graphic-design"){
        await page.evaluate(()=>document.getElementById("portfolio").scrollIntoView({behavior:"instant"}));
        await wait(450);
        await page.click('#portfolio button[aria-pressed="false"]');
        assert.equal(await page.$eval('#portfolio button[aria-pressed="true"]',b=>b.textContent),"Wedding");
        await page.evaluate(()=>window.scrollTo({top:0,behavior:"instant"}));
      }
      if(["/our-work","/graphic-design","/blog","/terms"].includes(path))await shot(path.slice(1));
    }
    assert.deepEqual(errors,[]);
    await page.close();
  }
  const cards = new Set();
  for (const path of routes) {
    const html = await fs.readFile("dist"+(path==="/"?"":path)+"/index.html","utf8");
    const image = html.match(/property="og:image" content="([^"]+)"/)[1];
    assert(html.includes('name="twitter:image" content="'+image+'"'));
    assert(html.includes('rel="canonical" href="https://smartapphub.co.za'+path+'"'));
    assert((await fs.stat("dist"+new URL(image).pathname)).size>1000);
    cards.add(image);
  }
  assert.equal(cards.size,routes.length);
  console.log("Journeys passed",routes.length,"routes and cards");
} finally {await browser.close(); server.httpServer.close()}
