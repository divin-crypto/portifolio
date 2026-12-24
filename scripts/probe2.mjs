import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';
const dist = '/home/user/portifolio/dist';
const MIME = { '.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.webm':'video/webm','.woff2':'font/woff2','.svg':'image/svg+xml' };
const server = http.createServer(async (req,res)=>{
  try{ const u=new URL(req.url,'http://x'); let f=path.join(dist,decodeURIComponent(u.pathname));
    try{const s=await stat(f); if(s.isDirectory()) f=path.join(f,'index.html');}catch{f=path.join(dist,'index.html');}
    res.writeHead(200,{'content-type':MIME[path.extname(f)]||'application/octet-stream'}); res.end(await readFile(f));
  }catch(e){res.writeHead(500);res.end(String(e));}
});
await new Promise(r=>server.listen(4199,'127.0.0.1',r));
const browser = await puppeteer.launch({ args:[...chromium.args,'--no-sandbox'], executablePath: await chromium.executablePath(), headless:'shell', defaultViewport:{width:1440,height:900} });
const page = await browser.newPage();
await page.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
await page.goto('http://127.0.0.1:4199/',{waitUntil:'load'});
await new Promise(r=>setTimeout(r,1500));
for (const y of [1740, 9840, 10740]) {
  const info = await page.evaluate((yy)=>{
    window.scrollTo(0, yy-450);
    return null;
  }, y);
  await new Promise(r=>setTimeout(r,300));
  const res = await page.evaluate((yy)=>{
    const el = document.elementFromPoint(720, yy - window.scrollY);
    if (!el) return {y:yy, none:true};
    const chain=[]; let n=el;
    while(n && n!==document.body && chain.length<5){
      chain.push({tag:n.tagName.toLowerCase(), id:n.id||'', cls:(n.className?.baseVal??n.className??'').toString().slice(0,90),
        bg:getComputedStyle(n).backgroundColor, fill:getComputedStyle(n).fill||''});
      n=n.parentElement;
    }
    return {y:yy, chain, html:el.outerHTML.slice(0,260)};
  }, y);
  console.log(JSON.stringify(res,null,1));
}
await browser.close(); server.close();
