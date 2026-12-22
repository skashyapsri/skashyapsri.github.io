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
    const links = await p.locator("a[data-need]:visible").all();
    for (const l of links) { await l.scrollIntoViewIfNeeded(); await l.click(); const want = +(await l.getAttribute("data-need")); if (!(await p.locator("input[name=need]").nth(want).isChecked())) return false; }
    await p.waitForTimeout(1200);
    return links.length >= 9 && (await p.locator("#contact").evaluate((e) => e.getBoundingClientRect().top < innerHeight)) && (await p.evaluate(() => document.activeElement.id === "c-text"));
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
  visit("resume downloads", async (p) => { const n = await p.locator("a[download]").count(); const [d] = await Promise.all([p.waitForEvent("download"), p.getByRole("link", { name: "Download my resume" }).first().click()]); return n >= 4 && d.suggestedFilename() === "Srikrishna-S-Kashyap-Resume.pdf"; }),
  visit("hobby page leads back to contact", async (p) => { await p.getByRole("link", { name: "Ask to try it" }).click(); await p.waitForURL(/#contact$/); return p.locator("#contact").isVisible(); }, {}, "outside-work/"),
  visit("desk items drag", async (p) => { await p.waitForTimeout(1500); const m = p.locator(".d-me"), a = await m.boundingBox(); await p.mouse.move(a.x + 80, a.y + 80); await p.mouse.down(); await p.mouse.move(a.x - 20, a.y + 160, { steps: 5 }); await p.mouse.up(); await p.waitForTimeout(400); const b = await m.boundingBox(); return Math.abs(b.x - a.x + 100) < 12 && Math.abs(b.y - a.y - 80) < 12; }),
  visit("every icon opens a window that leads somewhere", async (p) => { for (const n of ["CredMatrix", "Savasana AI", "Past work", "Research", "Code", "Teaching"]) { await p.evaluate(() => scrollTo({ top: 0, behavior: "instant" })); await p.locator(`[data-open="${n}"]`).click(); const w = p.locator(`[data-win="${n}"]`), to = await w.locator("a.btn").getAttribute("href"); if (!(await w.isVisible()) || !(await p.locator(to).count())) return false; await p.keyboard.press("Escape"); if (await w.isVisible()) return false; } return true; }),
  visit("every project opens on its own", async (p) => { for (const a of await p.locator("#files nav a").all()) { await a.click(); if ((await p.locator("#files .file:visible").count()) !== 1 || !(await p.locator(await a.getAttribute("href")).isVisible())) return false; } return (await p.locator("#files .file").count()) === 14; }),
  visit("next steps through projects", async (p) => { await p.locator("#files .file:visible .next").click(); return p.locator("#p-driveguard").isVisible(); }),
  visit("assistant answers all three requests", async (p) => { const a = p.locator(".agent"); await a.scrollIntoViewIfNeeded(); for (const [b, w] of [["Ask a question", "Three customers lead"], ["Search your files", "refund-policy.pdf, page 3"], ["Hand over a task", "Approval required"]]) { await a.getByRole("button", { name: b }).click(); await p.waitForTimeout(150); await a.locator(".ag-ask", { hasText: w }).waitFor({ timeout: 9000 }); } return true; }),
  visit("code tabs and clone command", async (p) => { await p.locator('#repos nav a[href="#c-ghi"]').click(); await p.locator("#c-ghi [data-copy]").click(); return (await clip(p)) === "git clone https://github.com/skashyapsri/ghi-forecasting.git"; }),
  visit("full product button", async (p) => (await p.getByRole("link", { name: "Open the full product" }).getAttribute("href")) === "https://app.credmatrix.ai/"),
  visit("project link opens that project", async (p) => p.locator("#p-hemista").isVisible(), {}, "#p-hemista"),
  visit("nothing about hobbies on the work page", async (p) => !/sitar|singing|raag|instruments|bookshelf/i.test(await p.locator("main").innerText())),
  visit("ask finds the right work", async (p) => { const a = p.locator(".askme"); await a.scrollIntoViewIfNeeded(); await p.waitForTimeout(500); await a.getByRole("searchbox").fill("satellites"); const first = await a.locator("ol h3").first().textContent(); await a.getByRole("searchbox").fill("zzzz"); return /ISRO|Satellite|Mission/i.test(first) && (await a.locator("ol").textContent()).includes("Nothing here"); }),
  visit("ask opens the career row", async (p) => { const a = p.locator(".askme"); await a.scrollIntoViewIfNeeded(); await p.waitForTimeout(500); await a.getByRole("searchbox").fill("Hemista"); await a.getByRole("link", { name: "Hemista" }).click(); await p.waitForTimeout(300); return p.locator("#role-5 .more").isVisible(); }),
  visit("unmix recovers the mixture", async (p) => { const u = p.locator(".unmix"); await u.scrollIntoViewIfNeeded(); await p.waitForTimeout(500); await u.getByLabel("Chlorophyll").fill("0.2"); await u.getByLabel("Pheophytin").fill("0"); const t = await u.locator(".un-row b").allTextContents(); return t[0] === "0.20" && Math.abs(+t[1] - 0.2) < 0.06 && +t[3] < 0.06; }),
  visit("career row", async (p) => { const d = p.locator(".rows details").nth(4); await d.locator("summary").click(); return d.locator(".more").isVisible(); }),
  visit("readable without JavaScript", async (p) => (await p.locator("h1").isVisible()) && (await p.locator(".c-mail").textContent()).includes("@"), { javaScriptEnabled: false }),
]);
console.log(results);
await browser.close();
process.exit(Object.values(results).every((r) => r === "ok") ? 0 : 1);
