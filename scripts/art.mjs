// Draws the social card shown when the site is shared.
import { chromium } from "playwright-core";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
const base = `${homedir()}/Library/Caches/ms-playwright/`;
const shell = readdirSync(base).filter((d) => d.startsWith("chromium_headless_shell")).sort().at(-1);
const browser = await chromium.launch({ executablePath: `${base}${shell}/chrome-headless-shell-mac-arm64/chrome-headless-shell` });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
const b64 = (f) => readFileSync(f).toString("base64");
await page.setContent(`<style>@font-face{font-family:A;src:url(data:font/woff2;base64,${b64("node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2")});font-weight:100 900;font-stretch:62% 125%}
*{margin:0}body{width:1200px;height:630px;overflow:hidden;background:linear-gradient(135deg,#faf5ff,#e8ecff);color:#1c1830;font-family:A;position:relative}
h1{position:absolute;left:60px;top:150px;width:650px;font-size:70px;line-height:1;letter-spacing:-.022em;font-stretch:112%;font-weight:780}
.g{position:absolute;right:0;top:0;width:0;height:0}.sun{position:absolute;right:-30px;top:50px;width:530px;height:530px;border-radius:47% 53% 44% 56%/52% 46% 54% 48%;background:linear-gradient(135deg,#9333ea,#4338ca);outline:2px solid #a78bfa;outline-offset:14px}.me{position:absolute;right:12px;bottom:0;height:590px}.k{position:absolute;left:60px;top:56px;width:62px}p{position:absolute;left:60px;bottom:56px;font-size:30px;font-weight:650}</style>
<div class="sun"></div><img class="me" src="data:image/png;base64,${b64("src/assets/portrait.png")}"><img class="k" src="data:image/svg+xml;base64,${b64("public/favicon.svg")}"><h1>I build AI products and lead the teams behind them.</h1><p>Srikrishna S Kashyap</p>`);
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(300);
writeFileSync("public/og.png", await page.screenshot());
await browser.close();
