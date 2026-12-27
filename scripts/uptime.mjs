// Independent availability check: runs on GitHub, outside the server it watches.
// Run it by hand with: node scripts/uptime.mjs
import { pathToFileURL } from "node:url";

const PAGES = [
  ["https://snowbros.me/", "SNOWBROS"],
  ["https://ved.snowbros.me/", "Ved Chauhan"],
  ["https://nova.snowbros.me/", "NOVA"],
  ["https://swiftdrop.snowbros.me/", "SwiftDrop"],
  ["https://amr-drug-repurposing.yaploft.tech/", "AMR Drug Repurposing"],
  ["https://amr-drug-repurposing.yaploft.tech/methodology", "AMR"],
  ["https://yaploft.tech/login", "Sign in"],
];

const get = (url, redirect = "follow") => fetch(url, { redirect, signal: AbortSignal.timeout(20_000), headers: { "user-agent": "uptime-check" } });

/** The page answers, says what it should, and its own scripts and styles load. */
export async function page(url, title) {
  // A new address each time, so a stored copy cannot hide a server that is down.
  for (const at of [url, `${url}?uptime=${Date.now()}`]) {
    const res = await get(at);
    if (res.status !== 200) throw new Error(`${at} answered ${res.status}`);
    const html = await res.text();
    const found = html.match(/<title>([^<]*)/)?.[1] ?? "";
    if (!found.includes(title)) throw new Error(`${at} is titled "${found}", expected "${title}"`);
    const assets = [...new Set([...html.matchAll(/(?:src|href)="(\/[^"]+\.(?:js|css))[^"]*"/g)].map((m) => m[1]))].filter((a) => !a.startsWith("/cdn-cgi/"));
    if (!assets.length) throw new Error(`${at} has no scripts or styles`);
    await Promise.all(
      assets.map(async (a) => {
        const r = await get(new URL(a, url));
        const type = r.headers.get("content-type") ?? "";
        await r.arrayBuffer();
        if (r.status !== 200 || !/javascript|css/.test(type)) throw new Error(`${new URL(a, url)} answered ${r.status} ${type}`);
      }),
    );
  }
}

async function redirects(url, to) {
  const res = await get(url, "manual");
  const at = res.headers.get("location");
  if (res.status < 300 || res.status > 399 || new URL(at ?? "", url).href !== to) throw new Error(`${url} answered ${res.status} to ${at}, expected ${to}`);
}

async function status(url, want) {
  const res = await get(url);
  if (res.status !== want) throw new Error(`${url} answered ${res.status}, expected ${want}`);
}

/** Three tries, so one lost packet does not raise an alarm. */
export async function attempt(check, wait = 20_000) {
  for (let left = 2; ; left--) {
    try {
      return await check();
    } catch (e) {
      if (!left) throw e;
      await new Promise((r) => setTimeout(r, wait));
    }
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const checks = [
    ...PAGES.map(([url, title]) => () => page(url, title)),
    () => redirects("https://www.snowbros.me/", "https://snowbros.me/"),
    () => redirects("https://yaploft.tech/", "https://yaploft.tech/login"),
    () => status("https://amr-drug-repurposing.yaploft.tech/api/health", 200),
    // Signed out, the console must answer, and must refuse.
    () => status("https://yaploft.tech/api/github/repos", 401),
  ];
  const failed = (await Promise.allSettled(checks.map((c) => attempt(c)))).filter((r) => r.status === "rejected");
  for (const f of failed) console.error(`::error::${f.reason.message}`);
  console.log(`${checks.length - failed.length} of ${checks.length} checks passed`);
  process.exitCode = failed.length ? 1 : 0;
}
