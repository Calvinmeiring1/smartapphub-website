// Run after npm run build with local Chrome. Generated JPGs ship as static assets.
import fs from "node:fs/promises";
import puppeteer from "puppeteer";

const data = async (path, mime) => "data:" + mime + ";base64," + (await fs.readFile("public/" + path)).toString("base64");
const routes = JSON.parse(await fs.readFile(".artifacts/public-routes.json", "utf8"));
const browser = await puppeteer.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 630 });
  await page.setContent(`<style>
    @font-face{font-family:Space;src:url(${await data("fonts/space-grotesk-600.woff2","font/woff2")})}
    body{margin:0;background:radial-gradient(ellipse at 95% 5%,#283d80,transparent 64%),#0e1221;
      color:white;font:34px Space;padding:66px 76px;overflow:hidden}
    header,footer{display:flex;align-items:center;gap:20px}
    img{width:84px;height:84px;object-fit:contain;margin-left:-16px}
    main{display:flex;align-items:center;height:355px}
    h1{font:78px/1.07 Space;letter-spacing:-2px;text-wrap:balance;margin:0}
    footer{color:#b1caff;justify-content:space-between;border-top:2px solid #52669e;padding-top:24px;font-size:27px}
    i{position:fixed;right:82px;top:86px;width:92px;height:34px;border-radius:40px;background:#779bff;transform:rotate(-25deg)}
    i:after{content:"";position:absolute;left:34px;top:30px;background:#88e4de;border-radius:50%;width:34px;height:34px}
  </style><header><img src="${await data("logo-icon.png","image/png")}">SmartAppHub<i></i></header>
  <main><h1></h1></main><footer><span></span>smartapphub.co.za</footer>`);
  await page.evaluate(()=>document.fonts.ready);
  await fs.mkdir("public/social", {recursive:true});
  for (const route of [...routes, "/404"]) {
    const html = await fs.readFile(route === "/404" ? "dist/404.html" : "dist" + (route === "/" ? "" : route) + "/index.html", "utf8");
    const file = new URL(html.match(/property="og:image" content="([^"]+)"/)[1]).pathname;
    const label = route.startsWith("/blog/") ? "Studio guides" : route === "/sitters" ? "Sitters · iPhone & Android" : "Pretoria · South Africa";
    await page.evaluate(({html,label})=>{
      const doc = new DOMParser().parseFromString(html,"text/html");
      const title = document.querySelector("h1");
      title.textContent = doc.title.split(" | ")[0];
      document.querySelector("footer span").textContent = label;
      title.style.fontSize = "78px";
      for(let size=76; title.offsetHeight>332 && size>40;size-=2) title.style.fontSize = size+"px";
    },{html,label});
    await page.screenshot({path:"public"+file, quality:90});
  }
} finally { await browser.close(); }
