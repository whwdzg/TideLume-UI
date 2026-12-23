#!/usr/bin/env node
/** Browser smoke test against the built showcase using local Edge + playwright-core. */
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const here = dirname(fileURLToPath(import.meta.url));
const appRoot = resolve(here, "..");
const dist = join(appRoot, "dist");
const edge = [process.env.EDGE_PATH, "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Microsoft/Edge/Application/msedge.exe"].filter(Boolean).find(existsSync);
if (!edge) throw new Error("Microsoft Edge not found (set EDGE_PATH)");
if (!existsSync(join(dist, "index.html"))) throw new Error("Run the showcase build first");

const mime = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png" };
const server = createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url ?? "/", "http://localhost").pathname);
  let file = join(dist, pathname === "/" ? "index.html" : pathname.slice(1));
  if (!file.startsWith(dist) || !existsSync(file) || statSync(file).isDirectory()) file = join(dist, "index.html");
  res.writeHead(200, { "content-type": mime[extname(file)] ?? "application/octet-stream" });
  res.end(readFileSync(file));
});
await new Promise((done) => server.listen(0, "127.0.0.1", done));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ executablePath: edge, headless: true, args: ["--force-color-profile=srgb", "--hide-scrollbars"] });
const errors = [];
let failed = 0;
let passed = 0;

async function step(name, fn) {
  try {
    await fn();
    passed += 1;
    console.log(`PASS  ${name}`);
  } catch (error) {
    failed += 1;
    console.error(`FAIL  ${name}\n      ${String(error?.message ?? error).split("\n").join("\n      ")}`);
  }
}

async function newPage(viewport = { width: 1440, height: 1000 }, mobile = false) {
  const context = await browser.newContext({ viewport, colorScheme: "light", reducedMotion: "reduce", locale: "zh-CN", isMobile: mobile, hasTouch: mobile, deviceScaleFactor: mobile ? 2 : 1 });
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  await cdp.send("Emulation.setEmulatedMedia", {
    features: [
      { name: "prefers-reduced-motion", value: "reduce" },
      { name: "prefers-reduced-transparency", value: "no-preference" },
    ],
  });
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  return { context, page, cdp };
}

const { context, page, cdp } = await newPage();
await page.goto(`${base}/#/overview`, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);

await step("overview renders hero, principles and three adopter cards", async () => {
  if (!(await page.locator("h1").first().textContent()).includes("潮汐")) throw new Error("hero headline missing");
  const count = await page.locator(".principle-card").count();
  if (count !== 3) throw new Error(`expected 3 principle cards, got ${count}`);
  if ((await page.locator(".adopter-card").count()) !== 3) throw new Error("expected 3 adopter cards");
});

await step("theme switch changes resolved theme tokens", async () => {
  await page.getByRole("radio", { name: "深色" }).click();
  await page.waitForFunction(() => document.querySelector(".site-root")?.getAttribute("data-tl-theme") === "dark");
  const bg = await page.evaluate(() => getComputedStyle(document.querySelector(".site-root")).getPropertyValue("--tl-color-bg-canvas").trim());
  if (bg.toLowerCase() !== "#07131c") throw new Error(`unexpected dark canvas token: ${bg}`);
  await page.getByRole("radio", { name: "浅色" }).click();
  await page.waitForFunction(() => document.querySelector(".site-root")?.getAttribute("data-tl-theme") === "light");
});

await step("material toggle degrades glass to opaque fallback and restores blur", async () => {
  const player = page.locator(".hero-stage__player .tl-playback-bar");
  const glassFilter = await player.evaluate((el) => getComputedStyle(el).backdropFilter || getComputedStyle(el).webkitBackdropFilter);
  if (!glassFilter.includes("blur(24px)")) throw new Error(`glass should blur by default, computed: ${glassFilter}`);
  await cdp.send("Emulation.setEmulatedMedia", {
    features: [
      { name: "prefers-reduced-motion", value: "reduce" },
      { name: "prefers-reduced-transparency", value: "reduce" },
    ],
  });
  await page.waitForFunction(() => matchMedia("(prefers-reduced-transparency: reduce)").matches);
  const reducedFilter = await player.evaluate((el) => getComputedStyle(el).backdropFilter || getComputedStyle(el).webkitBackdropFilter);
  if (reducedFilter !== "none") throw new Error(`reduced transparency should remove blur, computed: ${reducedFilter}`);
  await cdp.send("Emulation.setEmulatedMedia", {
    features: [
      { name: "prefers-reduced-motion", value: "reduce" },
      { name: "prefers-reduced-transparency", value: "no-preference" },
    ],
  });
  await page.getByRole("button", { name: "切换为实色降级材质" }).click();
  await page.waitForFunction(() => document.querySelector(".site-root")?.getAttribute("data-tl-glass") === "solid");
  const solidFilter = await player.evaluate((el) => getComputedStyle(el).backdropFilter || getComputedStyle(el).webkitBackdropFilter);
  if (solidFilter !== "none") throw new Error(`solid fallback should remove blur, computed: ${solidFilter}`);
  await page.getByRole("button", { name: "恢复光潮玻璃材质" }).click();
  await page.waitForFunction(() => document.querySelector(".site-root")?.getAttribute("data-tl-glass") === "glass");
});

await step("hero glass player is interactive (play/pause and favorite toast)", async () => {
  await page.getByRole("button", { name: "暂停", exact: true }).click();
  if ((await page.getByRole("button", { name: "播放", exact: true }).count()) !== 1) throw new Error("play/pause state did not toggle");
  await page.getByRole("button", { name: "收藏", exact: true }).click();
  await page.locator(".tl-toast[role='status']").first().waitFor();
});

await page.locator(".site-nav a", { hasText: "组件" }).click();
await page.waitForFunction(() => location.hash === "#/components");

await step("components page exposes all 30 live demos across five groups", async () => {
  await page.locator(".component-group").first().waitFor();
  const cards = await page.locator(".demo-card").count();
  if (cards !== 30) throw new Error(`expected 30 demo cards, got ${cards}`);
  if ((await page.locator(".component-group").count()) !== 5) throw new Error("expected 5 component groups");
});

await step("category filter narrows demos and reports the right count", async () => {
  await page.locator(".filter-bar").getByRole("button", { name: "表单" }).click();
  await page.waitForFunction(() => document.querySelectorAll(".component-group").length === 1);
  if (!(await page.locator(".filter-bar__count").textContent()).includes("8")) throw new Error("expected 8 form demos");
  if ((await page.locator(".demo-card").count()) !== 8) throw new Error("filtered form demo count mismatch");
  await page.locator(".filter-bar").getByRole("button", { name: "全部" }).click();
  await page.waitForFunction(() => document.querySelectorAll(".component-group").length === 5);
});

await step("Popover opens as glass dialog, focuses content, closes on Escape and restores focus", async () => {
  const trigger = page.getByRole("button", { name: "输出设置", exact: true });
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  const popover = page.getByRole("dialog", { name: "声音输出设置" });
  await popover.waitFor();
  if (!(await popover.getAttribute("class")).includes("tl-glass")) throw new Error("popover is missing glass material");
  await page.waitForFunction(() => !!document.activeElement?.closest(".tl-popover"));
  await page.keyboard.press("Escape");
  await popover.waitFor({ state: "detached" });
  await page.waitForFunction(() => document.activeElement?.tagName === "BUTTON" && (document.activeElement.textContent ?? "").includes("输出设置"));
  if (!(await trigger.evaluate((el) => el === document.activeElement))) throw new Error("focus was not returned to the popover trigger");
});

await step("Menu roving selection updates the demo and closes", async () => {
  const trigger = page.getByRole("button", { name: "打开操作菜单", exact: true });
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  const menu = page.getByRole("menu", { name: "笔记操作" });
  await menu.waitFor();
  await page.waitForFunction(() => !!document.activeElement?.closest(".tl-menu"));
  await page.keyboard.press("ArrowDown");
  const activeRole = await page.evaluate(() => document.activeElement?.getAttribute("role"));
  if (activeRole !== "menuitem") throw new Error(`ArrowDown did not move menu focus, active role=${activeRole}`);
  await page.getByRole("menuitem", { name: /导出 Markdown/ }).click();
  await menu.waitFor({ state: "detached" });
  await page.waitForFunction(() => document.activeElement?.tagName === "BUTTON" && (document.activeElement.textContent ?? "").includes("打开操作菜单"));
  if (!(await page.locator(".demo-output", { hasText: "最近操作" }).textContent()).includes("导出 Markdown")) throw new Error("menu selection was not reported");
});

await step("Dialog opens with initial focus, traps Escape, and returns focus", async () => {
  const trigger = page.getByRole("button", { name: "打开重命名对话框", exact: true });
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "重命名播放序列" });
  await dialog.waitFor();
  if (!(await dialog.getAttribute("class")).includes("tl-glass")) throw new Error("dialog missing glass material");
  await page.waitForFunction(() => document.activeElement?.tagName === "INPUT" && !!document.activeElement?.closest("[role='dialog']"));
  await page.keyboard.press("Escape");
  await dialog.waitFor({ state: "detached" });
  try {
    await page.waitForFunction(() => document.activeElement?.tagName === "BUTTON" && (document.activeElement.textContent ?? "").includes("打开重命名对话框"), null, { timeout: 2500 });
  } catch {
    const active = await page.evaluate(() => ({ html: document.activeElement?.outerHTML?.slice(0, 220), tag: document.activeElement?.tagName }));
    throw new Error(`dialog did not restore focus; active=${JSON.stringify(active)}`);
  }
  if (!(await trigger.evaluate((el) => el === document.activeElement))) {
    const activeInfo = await page.evaluate(() => ({ tag: document.activeElement?.tagName, cls: document.activeElement?.className, html: document.activeElement?.outerHTML?.slice(0, 180) }));
    throw new Error(`dialog did not restore focus; active=${JSON.stringify(activeInfo)}`);
  }
});

await step("Drawer opens as modal side sheet and dismisses with its close button", async () => {
  const trigger = page.getByRole("button", { name: "打开播放队列", exact: true });
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  const drawer = page.getByRole("dialog", { name: "播放队列" });
  await drawer.waitFor();
  if (!(await drawer.locator(".tl-list-item").count())) throw new Error("drawer content missing");
  await drawer.getByRole("button", { name: "关闭" }).click();
  await drawer.waitFor({ state: "detached" });
});

await step("Toast action fires, dismisses, and uses live region semantics", async () => {
  const trigger = page.getByRole("button", { name: "成功 Toast", exact: true });
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  const toast = page.locator(".tl-toast[role='status']", { hasText: "已复制链接" });
  await toast.waitFor();
  if (!(await toast.getAttribute("class")).includes("tl-glass")) throw new Error("toast missing glass material");
  await toast.getByRole("button", { name: "打开" }).click();
  await toast.waitFor({ state: "detached" });
});

await step("Select keyboard flow works inside the showcase forms", async () => {
  const trigger = page.getByRole("button", { name: "音质", exact: true });
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  const listbox = page.getByRole("listbox", { name: "音质" });
  await listbox.waitFor();
  await page.waitForFunction(() => document.activeElement?.getAttribute("role") === "option");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await listbox.waitFor({ state: "detached" });
  if (!(await trigger.textContent()).includes("标准 MP3")) throw new Error("Select keyboard selection did not update the trigger");
});

await page.goto(`${base}/#/material`, { waitUntil: "networkidle" });
await step("material lab scene switching updates the stage", async () => {
  await page.locator(".material-stage").waitFor();
  await page.getByRole("radio", { name: "纸雾" }).click();
  await page.waitForFunction(() => document.querySelector(".material-stage")?.getAttribute("data-scene") === "paper");
  const copy = await page.locator(".material-stage__actions .tl-button--glass").evaluate((el) => ({ text: el.textContent, color: getComputedStyle(el).color, bg: getComputedStyle(el).backgroundColor }));
  if (!copy.text.includes("收藏")) throw new Error("glass button label missing");
});

await step("glass and solid comparison scopes compute different backdrop behaviour", async () => {
  const filters = await page.locator(".material-compare-grid .tl-floating-bar").evaluateAll((els) => els.map((el) => ({ glass: getComputedStyle(el).backdropFilter || getComputedStyle(el).webkitBackdropFilter, scope: el.closest(".material-compare__panel")?.textContent?.slice(0, 4) })));
  const solid = filters.find((item) => item.glass === "none");
  if (!filters.some((item) => item.glass.includes("blur")) || !solid) throw new Error(`expected one blurred and one solid toolbar, got ${JSON.stringify(filters)}`);
});

await page.goto(`${base}/#/tokens`, { waitUntil: "networkidle" });
await step("Tokens page filters semantic colours and reflects theme", async () => {
  const initial = await page.locator(".swatch-grid .token-swatch").count();
  if (initial < 30) throw new Error(`expected semantic colour swatches, got ${initial}`);
  await page.getByRole("searchbox", { name: "筛选语义颜色" }).fill("glass");
  await page.waitForFunction(() => document.querySelectorAll(".swatch-grid .token-swatch").length > 0 && document.querySelectorAll(".swatch-grid .token-swatch").length < 15);
  if ((await page.locator(".swatch-grid .token-swatch").count()) === 0) throw new Error("glass filter returned no colours");
  await page.getByRole("tab", { name: /Token 浏览器/ }).click();
  await page.locator(".token-table tbody tr").first().waitFor();
  if ((await page.locator(".token-table tbody tr").count()) < 30) throw new Error("token browser rows missing");
});

await page.goto(`${base}/#/start`, { waitUntil: "networkidle" });
await step("Get started page shows architecture and adopter coverage", async () => {
  if ((await page.locator(".flow-node").count()) < 4) throw new Error("architecture nodes missing");
  if ((await page.locator(".coverage-card").count()) !== 3) throw new Error("coverage cards missing");
  await page.getByRole("tab", { name: /Android/ }).click();
  if (!(await page.locator(".code-block pre").first().textContent()).includes("TideLumeTheme")) throw new Error("Android tab did not swap code");
});

await context.close();

await step("no horizontal overflow on any desktop route", async () => {
  const { context: c, page: p } = await newPage();
  for (const route of ["overview", "components", "material", "tokens", "start"]) {
    await p.goto(`${base}/#/${route}`, { waitUntil: "networkidle" });
    const overflow = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (overflow > 1) throw new Error(`${route} overflows horizontally by ${overflow}px`);
  }
  await c.close();
});

await step("no horizontal overflow on mobile routes and bottom navigation is present", async () => {
  const { context: c, page: p } = await newPage({ width: 390, height: 844 }, true);
  for (const route of ["overview", "components", "material", "tokens", "start"]) {
    await p.goto(`${base}/#/${route}`, { waitUntil: "networkidle" });
    const overflow = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (overflow > 1) throw new Error(`${route} overflows mobile horizontally by ${overflow}px`);
    const navVisible = await p.locator(".site-mobile-nav").isVisible();
    if (!navVisible) throw new Error(`mobile bottom navigation missing on ${route}`);
  }
  await c.close();
});

await browser.close();
await new Promise((done) => server.close(done));
if (errors.length) {
  failed += 1;
  console.error("Browser console/page errors:\n" + [...new Set(errors)].join("\n"));
}
console.log(`\n${passed} passed, ${failed} failed`);
if (failed) process.exitCode = 1;
