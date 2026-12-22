// Prints /resume/ to the PDF that visitors download. Run while `npm run preview` is up, then build again.
import { chromium } from "playwright-core";
import { readdirSync } from "node:fs";
import { homedir } from "node:os";
const base = `${homedir()}/Library/Caches/ms-playwright/`;
const shell = readdirSync(base).filter((d) => d.startsWith("chromium_headless_shell")).sort().at(-1);
const browser = await chromium.launch({ executablePath: `${base}${shell}/chrome-headless-shell-mac-arm64/chrome-headless-shell` });
const page = await browser.newPage();
await page.goto("http://localhost:4321/resume/", { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: "public/Srikrishna-S-Kashyap-Resume.pdf", preferCSSPageSize: true, printBackground: true, tagged: true });
await browser.close();
