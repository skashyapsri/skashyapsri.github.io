// Loads the built site in Chromium, reports errors and overflow, and saves screenshots to shots/.
import { chromium } from "playwright-core";
import { mkdirSync, readdirSync } from "node:fs";
import { homedir } from "node:os";
const url = process.argv[2] ?? "http://localhost:4321/";
const base = `${homedir()}/Library/Caches/ms-playwright/`;
const shell = readdirSync(base).filter((d) => d.startsWith("chromium_headless_shell")).sort().at(-1);
const browser = await chromium.launch({ executablePath: `${base}${shell}/chrome-headless-shell-mac-arm64/chrome-headless-shell`, args: ["--use-angle=metal", "--enable-gpu"] });
mkdirSync("shots", { recursive: true });
const run = async (name, opts, path = "") => {
  const ctx = await browser.newContext(opts), page = await ctx.newPage(), errors = [];
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("response", (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
  await page.goto(url + path, { waitUntil: "networkidle" });
  await page.waitForTimeout(3600);
  await page.screenshot({ path: `shots/${name}-0.png` });
  const h = await page.evaluate(() => document.documentElement.scrollHeight), step = opts.viewport.height - 80;
  let i = 1;
  for (let y = step; y < h; y += step, i++) { await page.evaluate((v) => scrollTo({ top: v, behavior: "instant" }), y); await page.waitForTimeout(opts.javaScriptEnabled === false ? 50 : 1000); await page.screenshot({ path: `shots/${name}-${i}.png` }); }
  const over = opts.javaScriptEnabled === false ? "n/a" : await page.evaluate(() => { const w = innerWidth; return { scroll: document.documentElement.scrollWidth - w, wide: [...document.querySelectorAll("h1,h2,h3,p,a,button,li,dt,dd")].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.right > w + 1 || r.left < -1) && !e.classList.contains("skip"); }).map((e) => e.textContent.slice(0, 40)) }; });
  console.log(name, { height: h, shots: i, errors, over });
  await ctx.close();
};
await Promise.all([
  run("hdesk", { viewport: { width: 1440, height: 900 } }, "outside-work/"),
  run("hphone", { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }, "outside-work/"),
  run("desk", { viewport: { width: 1440, height: 900 } }),
  run("phone", { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }),
  run("still", { viewport: { width: 1024, height: 768 }, reducedMotion: "reduce" }),
]);
await browser.close();
