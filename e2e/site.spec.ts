import { expect, test } from "@playwright/test";

const SELECTED = ["amr-drug-repurposing", "nova", "snowbros-atlas", "stc-academy"];

test("homepage: one h1, the newest and the four selected projects in order, the pair, contact", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Hey, I'm Ved.");
  const hrefs = await page.locator("#work .feature-link").evaluateAll((els) => els.map((e) => e.getAttribute("href")));
  expect(hrefs[0]).toBe("/work/skill-deck");
  expect(hrefs.slice(1, 5)).toEqual(SELECTED.map((s) => `/work/${s}`));
  expect(hrefs).toContain("/work/vinnys-atelier");
  expect(hrefs).toContain("/work/accounic");
  await expect(page.getByRole("link", { name: /Résumé/ }).first()).toHaveAttribute("href", "/Ved_Chauhan_RESUME.pdf");
  await expect(page.getByRole("heading", { name: "Have something worth building?" })).toBeVisible();
});

test("old routes land somewhere sensible", async ({ page }) => {
  await page.goto("/quick");
  await expect(page).toHaveURL(/\/$/);
  const res = await page.goto("/work/ved-exe");
  expect(res?.status()).toBe(200);
  const missing = await page.goto("/work/not-a-project");
  expect(missing?.status()).toBe(404);
});

test("case study: headline, section index, every chapter present", async ({ page }) => {
  await page.goto("/work/amr-drug-repurposing");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Making a complex research workflow traceable");
  for (const id of ["problem", "evidence", "decisions", "outcomes", "limits"]) await expect(page.locator(`section#${id}`)).toHaveCount(1);
  await expect(page.locator("#limits")).toContainText("not clinical evidence");
  await expect(page.getByRole("link", { name: "Next project" }).or(page.locator(".next-link"))).toHaveAttribute("href", "/work/nova");
});

test("screenshot viewer: opens, traps nothing outside, Escape closes, focus returns", async ({ page }) => {
  await page.goto("/work/accounic");
  const opener = page.getByRole("button", { name: /^Enlarge:/ }).first();
  await opener.click();
  const dialog = page.locator("dialog.lightbox[open]");
  await expect(dialog).toBeVisible();
  await expect(page.locator("dialog.lightbox[open] .sheet-close")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(opener).toBeFocused();
});

test("experiment dialog opens from the keyboard and returns focus", async ({ page }) => {
  await page.goto("/");
  const item = page.locator(".exp").filter({ hasText: "Mentor" });
  await item.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog", { name: "Mentor" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(item).toBeFocused();
});

test("theme choice persists across reloads and is applied before paint", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await page.getByRole("button", { name: "Switch between light and dark theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  // The inline boot script sets it from storage before React hydrates.
  expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe("dark");
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(bg).toBe("rgb(10, 10, 10)");
});

test("copy email reports success to assistive tech", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await page.getByRole("button", { name: "Copy email address" }).first().click();
  await expect(page.getByRole("status").filter({ hasText: "Email address copied" })).toHaveCount(1);
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("vedchauhan2107@gmail.com");
});

test("browser Back from a case study returns to the same place on the homepage", async ({ page }) => {
  await page.goto("/");
  await page.locator('a[href="/work/snowbros-atlas"].feature-link').scrollIntoViewIfNeeded();
  const before = await page.evaluate(() => scrollY);
  expect(before).toBeGreaterThan(400);
  await page.locator('a[href="/work/snowbros-atlas"].feature-link').click();
  await expect(page).toHaveURL(/snowbros-atlas/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Making problems between files visible");
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  // The project that was clicked is back on screen.
  await expect(page.locator('a[href="/work/snowbros-atlas"].feature-link')).toBeInViewport();
  // and the page did not jump back to the top
  expect(await page.evaluate(() => scrollY)).toBeGreaterThan(before / 2);
});

test("content renders without JavaScript", async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator("#work .feature").first()).toBeVisible();
  await expect(page.getByRole("heading", { name: "First rank at Research Conclave 2026" })).toBeVisible();
  await ctx.close();
});

test("the photograph in the lens opens the About page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "About Ved" }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Based in Patan, Gujarat.");
});

test("notes switch shows every note and survives a reload", async ({ page, isMobile }) => {
  test.skip(isMobile, "notes are a desktop layer");
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Notes" });
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-notes", "on");
  await page.reload();
  await expect(page.getByRole("button", { name: "Notes" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".note-card").first()).toHaveCSS("opacity", "1");
});

for (const width of [320, 360, 375, 390, 430, 600, 768, 860, 1024, 1140, 1280, 1366, 1440, 1920, 2560]) {
  test(`no horizontal overflow at ${width}`, async ({ page, isMobile }) => {
    test.skip(isMobile && width > 1024, "wide screens belong to the desktop project");
    await page.setViewportSize({ width, height: 900 });
    for (const path of ["/", "/about", "/work/nova", "/work/swiftdrop", "/nowhere"]) {
      await page.goto(path, { waitUntil: "domcontentloaded" });
      await page.evaluate(() => document.fonts.ready);
      const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(over, `${path} at ${width}px`).toBeLessThanOrEqual(0);
    }
  });
}

test("the lens is a slider: arrows, Home and End move the focus and say where it is", async ({ page }) => {
  await page.goto("/");
  const focus = page.getByRole("slider", { name: "Focus" });
  await focus.focus();
  await expect(focus).toHaveAttribute("aria-valuetext", /^Photograph 1 of 4/);
  await page.keyboard.press("ArrowRight");
  await expect(focus).toHaveAttribute("aria-valuenow", "2");
  await page.keyboard.press("End");
  await expect(focus).toHaveAttribute("aria-valuenow", "4");
  await page.keyboard.press("Home");
  await expect(focus).toHaveAttribute("aria-valuenow", "1");
});

test("the lens point can be dragged, and always settles on a photograph", async ({ page }) => {
  await page.goto("/");
  const lens = (await page.locator(".lens").boundingBox())!;
  const point = (await page.getByRole("slider", { name: "Focus" }).boundingBox())!;
  await page.mouse.move(point.x + point.width / 2, point.y + point.height / 2);
  await page.mouse.down();
  await page.mouse.move(lens.x + lens.width * 0.75, lens.y + lens.height * 0.95, { steps: 6 });
  await page.mouse.move(lens.x + lens.width * 0.45, lens.y + lens.height, { steps: 6 });
  await page.waitForTimeout(150); // the hand stops before letting go, so nothing is thrown
  await page.mouse.up();
  await expect(page.getByRole("slider", { name: "Focus" })).toHaveAttribute("aria-valuenow", "2");
  await expect(page.locator(".lens-photos > span").nth(1)).toHaveCSS("opacity", "1");
  await expect(page).toHaveURL(/\/$/);
});

test("a seal link draws the same seal, and odd input is only ever text", async ({ page }) => {
  await page.goto("/#seal=Ada%20Lovelace");
  const input = page.getByLabel("Your name");
  await expect(input).toHaveValue("Ada Lovelace");
  await expect(page.locator("#method").getByRole("img", { name: "The seal of Ada Lovelace" })).toBeVisible();
  const hash = await page.locator(".maker-hash code").textContent();
  expect(hash).toMatch(/^[0-9a-f]{16}$/);
  await input.fill("<img src=x onerror=alert(1)>");
  await expect(page.locator(".maker-hash code")).not.toHaveText(hash!);
  await expect(page.locator('img[src="x"]')).toHaveCount(0);
  await input.fill("Ada Lovelace");
  await expect(page.locator(".maker-hash code")).toHaveText(hash!);
});

test("recognition: reachable from the first screen, and the certificate opens", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "first at Research Conclave 2026" }).click();
  await expect(page.getByRole("heading", { name: "First rank at Research Conclave 2026" })).toBeInViewport();
  await page.locator("#recognition").getByRole("button", { name: /^Enlarge:.*certificate/i }).first().click();
  await expect(page.locator("dialog.lightbox[open]")).toBeVisible();
});

test("the SwiftDrop recording can be paused", async ({ page }) => {
  await page.goto("/work/swiftdrop");
  const video = page.locator("video").first();
  await video.scrollIntoViewIfNeeded();
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(false);
  await page.getByRole("button", { name: "Pause the recording" }).click();
  expect(await video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  await expect(page.getByRole("button", { name: "Play the recording" })).toBeVisible();
});

test("the SwiftDrop recording waits to be asked under reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/work/swiftdrop");
  await expect(page.getByRole("button", { name: "Play the recording" })).toBeVisible();
  expect(await page.locator("video").first().evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
});

test("a case study's mail link carries its subject", async ({ page }) => {
  await page.goto("/work/nova");
  await expect(page.getByRole("link", { name: "Write to me" })).toHaveAttribute("href", /^mailto:vedchauhan2107@gmail\.com\?subject=/);
});

test("every project shows its own logo, and every image on the page loads", async ({ page }) => {
  const failed: string[] = [];
  const errors: string[] = [];
  page.on("response", (r) => r.status() >= 400 && failed.push(`${r.status()} ${r.url()}`));
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto("/");
  await expect(page.locator("#work .logo")).toHaveCount(10);
  // Pictures inside closed dialogs load when the dialog opens, so only the rendered ones count.
  const waiting = () =>
    page.locator("main img").evaluateAll((els) => {
      const left = (els as HTMLImageElement[]).filter((i) => i.offsetParent && !(i.complete && i.naturalWidth));
      left[0]?.scrollIntoView();
      return left.map((i) => i.currentSrc || i.src);
    });
  await expect.poll(waiting, { intervals: [150] }).toEqual([]);
  expect(failed).toEqual([]);
  expect(errors).toEqual([]);
});

test("the opening: scrolling passes through the lens into the work, and focus brings the intro back", async ({ page }) => {
  await page.goto("/");
  const wall = page.locator(".wall");
  await expect(wall).toHaveCSS("opacity", "0");
  await page.evaluate(() => scrollTo({ top: innerHeight * 1.1 + 200, behavior: "instant" }));
  await expect(wall).toHaveCSS("opacity", "1");
  await expect(page.locator(".intro-text")).toHaveCSS("opacity", "0");
  await page.getByRole("slider", { name: "Focus" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator(".intro-text")).toHaveCSS("opacity", "1");
});

test("the opening stays closed under reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".wall")).toBeHidden();
  await page.evaluate(() => scrollTo({ top: 300, behavior: "instant" }));
  await expect(page.locator(".intro-text")).toHaveCSS("opacity", "1");
});

test("scrolling seeks NOVA's film", async ({ page }) => {
  await page.goto("/");
  const shown = () => page.locator("#work .reel > img").evaluateAll((els) => els.findLastIndex((e) => getComputedStyle(e).visibility === "visible"));
  const to = (part: number) =>
    page.evaluate((p) => {
      const film = document.querySelector<HTMLElement>(".feature-screen")!;
      scrollTo({ top: film.getBoundingClientRect().top + scrollY + (film.offsetHeight - innerHeight) * p, behavior: "instant" });
    }, part);
  await to(0.05);
  await expect.poll(shown).toBe(0);
  await to(0.95);
  await expect.poll(shown).toBe(4);
});

test("about: the red point opens into the photograph, and the line on it can be read", async ({ page }) => {
  await page.goto("/about");
  const line = page.locator(".scope figcaption");
  await page.evaluate(() => {
    const h = document.querySelector<HTMLElement>(".horizon")!;
    scrollTo({ top: h.getBoundingClientRect().top + scrollY + h.offsetHeight - innerHeight, behavior: "instant" });
  });
  await expect(line).toHaveCSS("opacity", "1");
  await expect(line).toBeInViewport();
});

test("about: the mark tells the time in India, noon at the top", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-25T06:30:00Z"));
  await page.goto("/about");
  await expect(page.locator(".sky-time")).toHaveText("12:00");
  await expect(page.locator(".sky")).toHaveAttribute("data-sky", "day");
  await expect(page.locator(".sky g")).toHaveAttribute("style", /rotate\(-90deg\)/);
});

test("a side build can be opened, closed and opened again, and keeps its content while it closes", async ({ page }) => {
  await page.goto("/");
  const item = page.locator(".exp").filter({ hasText: "Mentor" });
  for (let i = 0; i < 2; i++) {
    await item.click();
    const sheet = page.getByRole("dialog", { name: "Mentor" });
    await expect(sheet).toHaveCSS("transform", "none");
    await sheet.getByRole("button", { name: "Close" }).click();
    await expect(page.locator("dialog.sheet:not(.lightbox) .sheet-body")).toHaveCount(1);
    await expect(sheet).toHaveCount(0);
  }
});

test("reduced motion: headlines are whole at once and cards stay flat", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("h1 .w").last()).toHaveCSS("animation-name", "none");
  await page.locator(".more-site").hover();
  await expect(page.locator(".more-site")).toHaveCSS("transform", "none");
});

test("About opens through the ring, except when the lens photograph becomes the portrait", async ({ page }) => {
  await page.goto("/about");
  await expect(page.locator(".about-ring")).toHaveCSS("animation-name", "ring-passes");
  await expect(page.locator(".about-ring")).toBeHidden(); // it leaves nothing over the photograph
  await page.goto("/");
  await page.getByRole("link", { name: "About me" }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.locator(".about-ring")).toHaveCSS("display", "none");
  await expect(page.locator(".about-top img")).toHaveCSS("clip-path", "none");
});

test("names fill their rooms without being cut off at any width", async ({ page, isMobile }) => {
  for (const width of isMobile ? [320, 390] : [1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ["/", "/work/amr-drug-repurposing", "/work/accounic"]) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      const spill = await page.locator(".room-name").evaluateAll((els) =>
        els.map((el) => {
          const r = document.createRange();
          r.selectNodeContents(el.firstElementChild!);
          return Math.round(r.getBoundingClientRect().right - el.getBoundingClientRect().right);
        }),
      );
      expect(spill.length).toBeGreaterThan(0);
      expect(Math.max(...spill), `${path} at ${width}px`).toBeLessThanOrEqual(4);
    }
  }
});

test("the first screen holds the greeting, the words and the lens, and none covers another", async ({ page, isMobile }) => {
  for (const [width, height] of isMobile ? [[390, 844]] : [[1440, 900], [1366, 768], [1024, 768], [1920, 1080]]) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    const [name, text, lens] = await Promise.all([".intro .room-name", ".intro-text", ".lens"].map(async (s) => (await page.locator(s).boundingBox())!));
    const at = `${width}x${height}`;
    expect(lens.y, at).toBeGreaterThanOrEqual(name.y + name.height * 0.95);
    expect(lens.y + lens.height, at).toBeLessThanOrEqual(height);
    if (!isMobile) expect(text.x + text.width, at).toBeLessThanOrEqual(lens.x);
  }
});

test("case study: the dial and the index follow the reading", async ({ page, isMobile }) => {
  await page.goto("/work/nova");
  await expect(page.locator(".dial text")).toHaveText("1");
  await page.locator(".decision").nth(2).evaluate((el) => scrollTo({ top: el.getBoundingClientRect().top + scrollY - innerHeight * 0.2, behavior: "instant" }));
  await expect(page.locator(".dial text")).toHaveText("3");
  if (isMobile) return;
  await expect(page.locator(".toc [aria-current]")).toHaveText("Decisions");
  await page.locator(".toc").getByRole("link", { name: "Outcomes" }).click();
  await expect(page.locator("#outcomes h2")).toBeInViewport();
  await expect(page.locator(".toc [aria-current]")).toHaveText("Outcomes");
});

test("404: the point can be thrown, stays on the screen, and goes back in the ring", async ({ page }) => {
  await page.goto("/nowhere");
  const point = page.locator(".lost-mark circle");
  await expect.poll(() => point.evaluate((el) => el.getAnimations().every((a) => a.playState === "finished"))).toBe(true);
  const rest = (await point.boundingBox())!;
  const width = page.viewportSize()!.width;
  await page.mouse.move(rest.x + rest.width / 2, rest.y + rest.height / 2);
  await page.mouse.down();
  await page.mouse.move(width * 0.6, 200, { steps: 4 });
  await page.mouse.move(width * 0.8, 120, { steps: 4 });
  await page.mouse.up();
  // it lands on the same floor, inside the window
  await expect.poll(async () => Math.round((await point.boundingBox())!.y - rest.y)).toBe(0);
  const landed = (await point.boundingBox())!;
  expect(landed.x + landed.width / 2).toBeLessThan(width);
  await page.getByRole("button", { name: "Put it back" }).press("Enter");
  await expect(page.locator(".lost-say")).toContainText("Back where it belongs");
  await expect.poll(() => point.evaluate((el) => (el as SVGElement).style.translate)).toMatch(/^0px( 0px)?$/);
});

test("the lens is drawn through glass, and shows the plain photographs without WebGL", async ({ page, browser }) => {
  await page.goto("/");
  const glass = page.locator(".lens-photos canvas");
  await expect(glass).toHaveCSS("opacity", "1");
  const plain = await browser.newPage();
  await plain.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  await plain.goto("/");
  await expect(plain.locator(".lens-photos img").first()).toBeVisible();
  await expect(plain.locator(".lens-photos canvas")).toHaveCSS("opacity", "0");
  await plain.close();
});

test("a page opens from the point that was pressed", async ({ page }) => {
  await page.goto("/work/nova");
  const link = page.locator(".next-link");
  await link.scrollIntoViewIfNeeded();
  const left = (await link.boundingBox())!.x;
  const seen = page.waitForFunction(() => document.getAnimations().some((a) => (a as CSSAnimation).animationName === "iris-opens"));
  await link.click({ position: { x: 60, y: 60 } });
  await seen;
  const x = await page.evaluate(() => parseFloat(document.documentElement.style.getPropertyValue("--iris-x")));
  expect(x).toBeCloseTo(left + 60, -1);
  await expect(page).not.toHaveURL(/nova$/);
  await expect(page.locator("h1")).toBeVisible();
});
