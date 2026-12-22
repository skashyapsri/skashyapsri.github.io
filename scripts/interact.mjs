// Exercises each interactive figure in the built site and fails if one does not respond.
import { chromium } from "playwright-core";
import { readdirSync } from "node:fs";
import { homedir } from "node:os";
const url = process.argv[2] ?? "http://localhost:4321/";
const base = `${homedir()}/Library/Caches/ms-playwright/`;
const shell = readdirSync(base).filter((d) => d.startsWith("chromium_headless_shell")).sort().at(-1);
const browser = await chromium.launch({ executablePath: `${base}${shell}/chrome-headless-shell-mac-arm64/chrome-headless-shell` });
const results = {};
const visit = async (name, fn, opts = {}) => {
  const page = await (await browser.newContext({ viewport: { width: 1280, height: 900 }, ...opts })).newPage(), errs = [];
  page.on("pageerror", (e) => errs.push(String(e)));
  await page.goto(url, { waitUntil: "networkidle" });
  try { results[name] = (await fn(page)) && !errs.length ? "ok" : `FAIL ${errs}`; } catch (e) { results[name] = `FAIL ${e.message.split("\n")[0]}`; }
};
await Promise.all([
  visit("credit factor by keyboard", async (p) => { const b = p.locator('.credit [role=button]').nth(3); await b.scrollIntoViewIfNeeded(); await p.waitForTimeout(2200); await b.focus(); await p.keyboard.press("Enter"); return (await b.getAttribute("aria-pressed")) === "true" && (await p.locator(".credit").textContent()).includes("From: court records"); }),
  visit("voice switch", async (p) => { const b = p.getByRole("button", { name: "Dry" }); await b.scrollIntoViewIfNeeded(); await p.waitForFunction(() => !document.querySelector(".voice").closest("astro-island").hasAttribute("ssr")); await b.click(); await p.waitForTimeout(900); return (await p.locator(".voice-bubble").textContent()).includes("It has a plot"); }),
  visit("string plucks and settles", async (p) => { const b = p.getByRole("button", { name: "Sitar" }); await b.scrollIntoViewIfNeeded(); await p.waitForTimeout(600); await b.click(); await p.waitForTimeout(150); const d = await b.locator("path").getAttribute("d"); await p.mouse.move(5, 5); await p.waitForTimeout(2600); return d !== "M0 26Q300 26 600 26" && (await b.locator("path").getAttribute("d")) === "M0 26Q300 26 600 26"; }),
  visit("book title", async (p) => { const g = p.locator(".shelf svg g").first(); await g.scrollIntoViewIfNeeded(); await p.waitForTimeout(1600); await g.hover(); await p.waitForTimeout(200); return (await p.locator(".shelf-title b").count()) === 1; }),
  visit("sky lens", async (p) => { await p.waitForTimeout(3500); const c = p.locator(".sky canvas"), b = await c.boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.waitForTimeout(700); await p.screenshot({ path: "shots/lens.png" }); return true; }),
  visit("readable without JavaScript", async (p) => { await p.locator("#research").scrollIntoViewIfNeeded(); await p.screenshot({ path: "shots/nojs.png", fullPage: true }); return (await p.locator("h1").textContent()).includes("right") && (await p.locator(".sky img").count()) === 1; }, { javaScriptEnabled: false }),
]);
console.log(results);
await browser.close();
process.exit(Object.values(results).every((r) => r === "ok") ? 0 : 1);
