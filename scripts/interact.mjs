// Uses every interactive part of the built site and fails if one does not respond.
import { chromium } from "playwright-core";
import { readdirSync } from "node:fs";
import { homedir } from "node:os";
const url = process.argv[2] ?? "http://localhost:4321/";
const base = `${homedir()}/Library/Caches/ms-playwright/`;
const shell = readdirSync(base).filter((d) => d.startsWith("chromium_headless_shell")).sort().at(-1);
const browser = await chromium.launch({ executablePath: `${base}${shell}/chrome-headless-shell-mac-arm64/chrome-headless-shell` });
const results = {};
const visit = async (name, fn, opts = {}, path = "") => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, permissions: ["clipboard-read", "clipboard-write"], ...opts }), page = await ctx.newPage(), errs = [];
  page.on("pageerror", (e) => errs.push(String(e)));
  await page.goto(url + path, { waitUntil: "networkidle" });
  try { const r = await fn(page, ctx); results[name] = r && !errs.length ? "ok" : `FAIL ${errs}`; } catch (e) { results[name] = `FAIL ${e.message.split("\n")[0]}`; }
  await ctx.close();
};
const clip = (p) => p.evaluate(() => navigator.clipboard.readText());
const fill = async (p) => { await p.getByLabel("Your name").fill("Asha"); await p.getByLabel("Your message").fill("A pricing tool"); };
await Promise.all([
  visit("contact links choose the subject", async (p) => {
    const links = await p.locator("a[data-need]").all();
    for (const l of links) { await l.scrollIntoViewIfNeeded(); await l.click(); const want = +(await l.getAttribute("data-need")); if (!(await p.locator("input[name=need]").nth(want).isChecked())) return false; }
    await p.waitForTimeout(1200);
    return links.length === 6 && (await p.locator("#contact").evaluate((e) => e.getBoundingClientRect().top < innerHeight)) && (await p.evaluate(() => document.activeElement.id === "c-text"));
  }),
  visit("Send with Gmail", async (p, ctx) => { await ctx.route("**://mail.google.com/**", (r) => r.fulfill({ body: "ok" })); await fill(p); const [pop] = await Promise.all([ctx.waitForEvent("page"), p.getByRole("button", { name: "Send with Gmail" }).click()]); await pop.waitForURL(/google/); const q = new URL(pop.url()).searchParams; return q.get("to") === "skashyapsri04@gmail.com" && q.get("body").includes("A pricing tool") && q.get("su").includes("Asha"); }),
  visit("mail app link", async (p) => { await fill(p); const h = await p.getByRole("link", { name: "Use my mail app" }).getAttribute("href"); return h.startsWith("mailto:skashyapsri04@gmail.com?") && decodeURIComponent(h).includes("A pricing tool"); }),
  visit("copy buttons", async (p) => { await fill(p); await p.getByRole("button", { name: "Copy message" }).click(); const m = await clip(p); await p.getByRole("button", { name: "Copy email address" }).click(); return m.includes("A pricing tool") && (await clip(p)) === "skashyapsri04@gmail.com" && (await p.getByRole("status").textContent()).includes("copied"); }),
  visit("credit tabs", async (p) => { const a = p.locator(".credit"), t = await a.innerText(); await a.getByRole("button", { name: "Background check" }).click(); const u = await a.innerText(); await a.getByRole("button", { name: "Portfolio" }).click(); return t !== u && (await a.locator("table").count()) === 1; }),
  visit("approve", async (p) => { const a = p.locator(".agent"); await a.scrollIntoViewIfNeeded(); const b = a.getByRole("button", { name: "Approve" }); await b.waitFor({ timeout: 15000 }); await b.click(); await p.waitForTimeout(400); return (await a.locator(".ag-ask.end").count()) === 1; }),
  visit("photo opens and closes", async (p) => { await p.locator("[data-zoom]").first().click(); const w = await p.locator("#zoom img").evaluate((i) => i.decode().then(() => i.naturalWidth)); await p.keyboard.press("Escape"); await p.waitForTimeout(200); return w > 300 && !(await p.locator("#zoom").isVisible()); }),
  visit("every video opens and stops", async (p, ctx) => { await ctx.route("**youtube-nocookie.com/**", (r) => r.fulfill({ body: "ok" })); const all = await p.locator("[data-yt]").all(); for (const v of all) { await v.scrollIntoViewIfNeeded(); await v.click(); const src = await p.locator("#zoom iframe").getAttribute("src"); if (!src.includes(await v.getAttribute("data-yt"))) return false; await p.getByRole("button", { name: "Close" }).click(); await p.locator("#zoom iframe").waitFor({ state: "detached", timeout: 1500 }); } return all.length === 17; }, {}, "outside-work/"),
  visit("string plucks", async (p) => { const b = p.locator(".strings button").nth(2); await b.scrollIntoViewIfNeeded(); await p.waitForTimeout(900); await b.click(); await p.waitForTimeout(150); return (await b.locator("path").getAttribute("d")) !== "M0 26Q300 26 600 26"; }, {}, "outside-work/"),
  visit("book covers load and filter", async (p) => { const b = p.locator(".shelf"); await b.scrollIntoViewIfNeeded(); await p.waitForTimeout(3500); const ok = await b.locator(".cover img").evaluateAll((x) => x.filter((i) => i.naturalWidth > 60).length); await b.getByRole("button", { name: /Five stars/ }).click(); await p.waitForTimeout(700); const n = await b.locator(".covers > li").count(); return ok >= 6 && n > 0 && (await b.locator(".stars").allTextContents()).every((s) => s === "5/5"); }, {}, "outside-work/"),
  visit("theme switch is remembered", async (p) => { const t = () => p.evaluate(() => document.documentElement.dataset.theme); const a = await t(); await p.locator("#theme").click(); const b = await t(); await p.reload(); return a !== b && (await t()) === b; }),
  visit("phone menu", async (p) => { await p.getByRole("button", { name: "Menu" }).click(); await p.locator("#menu").getByRole("link", { name: "Career" }).click(); await p.waitForTimeout(2500); return !(await p.locator("#menu").isVisible()) && (await p.locator("#career").evaluate((e) => Math.abs(e.getBoundingClientRect().top) < 160)); }, { viewport: { width: 390, height: 844 } }),
  visit("resume downloads", async (p) => { const n = await p.locator("a[download]").count(); const [d] = await Promise.all([p.waitForEvent("download"), p.getByRole("link", { name: "Download my resume" }).first().click()]); return n >= 3 && d.suggestedFilename() === "Srikrishna-S-Kashyap-Resume.pdf"; }),
  visit("hobby page leads back to contact", async (p) => { await p.getByRole("link", { name: "Ask to try it" }).click(); await p.waitForURL(/#contact$/); return p.locator("#contact").isVisible(); }, {}, "outside-work/"),
  visit("halo learns, follows and reshapes", async (p) => { const h = p.locator(".halo"), c = p.locator(".halo canvas"), snap = () => c.evaluate((e) => { const d = e.getContext("2d").getImageData(0, 0, e.width, e.height).data; let s = 0; for (let i = 3; i < d.length; i += 400) s += d[i]; return s; }); await p.waitForFunction(() => +document.querySelector(".halo").dataset.step >= 900, null, { timeout: 40000 }); const s0 = await snap(); const box = await c.boundingBox(); await p.mouse.move(box.x + box.width - 60, box.y + 60); await p.waitForTimeout(1500); if (Math.abs((await snap()) - s0) < 500) return false; await p.getByRole("button", { name: "Reshape it" }).click(); await p.waitForFunction(() => +document.querySelector(".halo").dataset.points > 72, null, { timeout: 20000 }); return true; }),
  visit("headline reacts and reads as one sentence", async (p) => { await p.waitForTimeout(2000); const l = p.locator("h1 i").nth(4), b = await l.boundingBox(); await p.mouse.move(b.x + 4, b.y + 10); await p.waitForTimeout(700); return +(await l.evaluate((e) => getComputedStyle(e).fontWeight)) > 820 && (await p.getByRole("heading", { level: 1, name: "I build AI products and lead the teams behind them." }).count()) === 1; }),
  visit("ask finds the right work", async (p) => { const a = p.locator(".askme"); await a.scrollIntoViewIfNeeded(); await p.waitForTimeout(500); await a.getByRole("searchbox").fill("satellites"); const first = await a.locator("ol h3").first().textContent(); await a.getByRole("searchbox").fill("zzzz"); return /ISRO|Satellite|Mission/i.test(first) && (await a.locator("ol").textContent()).includes("Nothing here"); }),
  visit("ask opens the career row", async (p) => { const a = p.locator(".askme"); await a.scrollIntoViewIfNeeded(); await p.waitForTimeout(500); await a.getByRole("searchbox").fill("Hemista"); await a.getByRole("link", { name: "Hemista" }).click(); await p.waitForTimeout(300); return p.locator("#role-5 .more").isVisible(); }),
  visit("unmix recovers the mixture", async (p) => { const u = p.locator(".unmix"); await u.scrollIntoViewIfNeeded(); await p.waitForTimeout(500); await u.getByLabel("Chlorophyll").fill("0.2"); await u.getByLabel("Pheophytin").fill("0"); const t = await u.locator(".un-row b").allTextContents(); return t[0] === "0.20" && Math.abs(+t[1] - 0.2) < 0.06 && +t[3] < 0.06; }),
  visit("career row", async (p) => { const d = p.locator(".rows details").nth(4); await d.locator("summary").click(); return d.locator(".more").isVisible(); }),
  visit("readable without JavaScript", async (p) => (await p.locator("h1").isVisible()) && (await p.locator(".c-mail").textContent()).includes("@"), { javaScriptEnabled: false }),
]);
console.log(results);
await browser.close();
process.exit(Object.values(results).every((r) => r === "ok") ? 0 : 1);
