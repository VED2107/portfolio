/**
 * Re-takes the project covers from the live products, so the portfolio never shows an old version.
 *   node scripts/capture-work.mjs <output-dir>
 * Writes PNGs (and timed JPEG frames for SwiftDrop's console); convert and place them by hand.
 * Each site is captured twice, at desktop and phone widths, using its own responsive layout.
 */
import { chromium } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";

const out = process.argv[2];
if (!out) throw new Error("Usage: node scripts/capture-work.mjs <output-dir>");
mkdirSync(out, { recursive: true });

const DESKTOP = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 };
const PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true };
const AMR = "https://amr-drug-repurposing.yaploft.tech";
const STC = "https://stc.vercel.app";

/** name, url, device, scroll offset, settle time in ms */
const SHOTS = [
  ["amr", AMR, DESKTOP, 0, 5000],
  ["amr-m", AMR, PHONE, 0, 5000],
  ["amr-method", AMR, DESKTOP, "How this site works", 3000],
  ["amr-dashboard", `${AMR}/dashboard`, DESKTOP, 0, 5000],
  ["stc", STC, DESKTOP, 0, 5000],
  ["stc-m", STC, PHONE, 0, 5000],
  ["swiftdrop", "https://swiftdrop.snowbros.me", DESKTOP, 0, 9000],
  ["swiftdrop-m", "https://swiftdrop.snowbros.me", PHONE, 0, 9000],
  ["snowbros", "https://snowbros.me", DESKTOP, 0, 5000],
];

const browser = await chromium.launch({ channel: "chrome" });
const queue = [...SHOTS];
async function worker() {
  for (let job = queue.shift(); job; job = queue.shift()) {
    const [name, url, device, at, settle] = job;
    const page = await browser.newPage(device);
    const res = await page.goto(url, { waitUntil: "load" });
    if (!res?.ok()) throw new Error(`${url} answered ${res?.status()}`);
    if (typeof at === "string") {
      await page.getByRole("heading", { name: at }).scrollIntoViewIfNeeded();
      await page.getByRole("heading", { name: at }).evaluate((h) => window.scrollBy({ top: h.getBoundingClientRect().top - 130, behavior: "instant" }));
    }
    await page.waitForTimeout(settle);
    await page.screenshot({ path: `${out}/${name}.png` });
    await page.close();
    console.log(name);
  }
}
async function console_() {
  const page = await browser.newPage(DESKTOP);
  await page.goto("https://swiftdrop.snowbros.me", { waitUntil: "load" });
  await page.waitForTimeout(1500);
  mkdirSync(`${out}/swiftdrop-frames`, { recursive: true });
  const times = [];
  const start = Date.now();
  while (Date.now() - start < 30_000) {
    times.push(Date.now() - start);
    await page.screenshot({ path: `${out}/swiftdrop-frames/${String(times.length).padStart(4, "0")}.jpg`, type: "jpeg", quality: 92, clip: { x: 0, y: 66, width: 1440, height: 640 } });
  }
  writeFileSync(`${out}/swiftdrop-frames/times.json`, JSON.stringify(times));
  console.log("console frames", times.length);
}
await Promise.all([worker(), worker(), worker(), console_()]);
await browser.close();
