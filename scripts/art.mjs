// Renders the no-WebGL poster and the social card from the built site. Run while `npm run preview` is up.
import { chromium } from "playwright-core";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { homedir } from "node:os";
const base = `${homedir()}/Library/Caches/ms-playwright/`;
const shell = readdirSync(base).filter((d) => d.startsWith("chromium_headless_shell")).sort().at(-1);
const browser = await chromium.launch({ executablePath: `${base}${shell}/chrome-headless-shell-mac-arm64/chrome-headless-shell` });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
await page.goto(process.argv[2] ?? "http://localhost:4321/", { waitUntil: "networkidle" });
await page.addStyleTag({ content: "body,html,main{background:transparent!important}.sky{margin:0!important}" });
await page.waitForTimeout(700);
await page.locator(".sky canvas").screenshot({ path: "shots/sky.png", omitBackground: true });
execFileSync("magick", ["shots/sky.png", "-resize", "1200x600!", "-quality", "70", "public/sky.webp"]);
const font = readFileSync("node_modules/@fontsource-variable/mona-sans/files/mona-sans-latin-wdth-normal.woff2").toString("base64");
const sky = readFileSync("shots/sky.png").toString("base64");
await page.setViewportSize({ width: 1200, height: 630 });
await page.setContent(`<style>@font-face{font-family:M;src:url(data:font/woff2;base64,${font});font-weight:200 900;font-stretch:75% 125%}
*{margin:0}body{width:1200px;height:630px;overflow:hidden;background:#f5f7f9;color:#0b1a30;font-family:M;position:relative}
h1{position:absolute;left:64px;top:58px;font-size:84px;line-height:1;letter-spacing:-.038em;font-stretch:119%;font-weight:640;width:1000px}
img{position:absolute;left:530px;top:262px;width:860px}p{position:absolute;left:66px;bottom:60px;font-size:30px;line-height:1.35;font-weight:600}span{font-weight:450;color:#4a5a70}</style>
<img src="data:image/png;base64,${sky}"><h1>I build AI for decisions that have to be right.</h1><p>Srikrishna S Kashyap<br><span>Product, engineering, research</span></p>`);
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(300);
writeFileSync("public/og.png", await page.screenshot());
await browser.close();
