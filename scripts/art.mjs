// Draws the social card shown when the site is shared.
import { chromium } from "playwright-core";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
const base = `${homedir()}/Library/Caches/ms-playwright/`;
const shell = readdirSync(base).filter((d) => d.startsWith("chromium_headless_shell")).sort().at(-1);
const browser = await chromium.launch({ executablePath: `${base}${shell}/chrome-headless-shell-mac-arm64/chrome-headless-shell` });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
const b64 = (f) => readFileSync(f).toString("base64");
await page.setContent(`<style>@font-face{font-family:B;src:url(data:font/woff2;base64,${b64("node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2")});font-weight:200 800}
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;overflow:hidden;background:#f3f0e8 linear-gradient(#e6e0d2 1px,transparent 1px) 0 0/100% 32px;color:#17181c;font-family:B;position:relative}
.w{position:absolute;left:48px;top:56px;width:730px;height:500px;background:#fffdf8;border:2px solid #17181c;border-radius:12px;overflow:hidden;box-shadow:0 26px 40px -22px rgba(40,30,10,.55)}.b{height:52px;background:#e9e4d8;border-bottom:2px solid #17181c;display:flex;align-items:center;gap:12px;padding:0 16px;font-size:23px;font-weight:700}.b img{width:32px}h1{padding:46px 44px;font-size:84px;line-height:.97;letter-spacing:-.04em;font-weight:700}h1 span{background:linear-gradient(transparent 58%,#ffd95a 58% 92%,transparent 92%)}
.p{position:absolute;right:52px;top:92px;width:330px;background:#fff;padding:14px 14px 0;rotate:3deg;box-shadow:0 26px 36px -20px rgba(40,30,10,.6);font:600 21px B}.p img{width:100%;height:350px;object-fit:cover;object-position:50% 0;background:#e3b23c;display:block}.p div{padding:14px 4px 18px}</style>
<div class="w"><div class="b"><img src="data:image/svg+xml;base64,${b64("public/favicon.svg")}">Srikrishna S Kashyap</div><h1>I build AI products and <span>lead the teams</span> behind them.</h1></div><div class="p"><img src="data:image/png;base64,${b64("src/assets/portrait.png")}"><div>Bengaluru, India</div></div>`);
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(300);
writeFileSync("public/og.png", await page.screenshot());
await browser.close();
