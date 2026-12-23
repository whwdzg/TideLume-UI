#!/usr/bin/env node
/**
 * Serves the built showcase on an ephemeral port, drives it with the installed
 * Edge browser through playwright-core and writes reproducible screenshots to
 * docs/screenshots. No network or downloaded browser binary is required.
 */
import { createServer } from "node:http";
import { existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const here = dirname(fileURLToPath(import.meta.url));
const appRoot = resolve(here, "..");
const repoRoot = resolve(appRoot, "..", "..");
const dist = join(appRoot, "dist");
const outDir = join(repoRoot, "docs", "screenshots");
const edgeCandidates = [
  process.env.EDGE_PATH,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
].filter(Boolean);
const executablePath = edgeCandidates.find((candidate) => existsSync(candidate));

if (!executablePath) throw new Error("Microsoft Edge was not found. Set EDGE_PATH to its executable.");
if (!existsSync(join(dist, "index.html"))) throw new Error("Build the showcase first: pnpm --filter @tidelume/showcase build");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
};

const server = createServer((req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url ?? "/", "http://localhost").pathname);
    let file = join(dist, pathname === "/" ? "index.html" : pathname.slice(1));
    if (!file.startsWith(dist) || !existsSync(file) || statSync(file).isDirectory()) file = join(dist, "index.html");
    res.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream", "cache-control": "no-store" });
    res.end(readFileSync(file));
  } catch (error) {
    res.writeHead(500);
    res.end(String(error));
  }
});

await new Promise((resolvePromise) => server.listen(0, "127.0.0.1", resolvePromise));
const port = server.address().port;
const base = `http://127.0.0.1:${port}`;
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({
  executablePath,
  headless: true,
  args: ["--force-color-profile=srgb", "--disable-lcd-text", "--hide-scrollbars"],
});
const issues = [];

async function openPage(route, theme, viewport, reducedMotion = "reduce", mobile = false) {
  const context = await browser.newContext({
    viewport,
    colorScheme: theme === "dark" ? "dark" : "light",
    reducedMotion,
    deviceScaleFactor: mobile ? 2 : 1,
    isMobile: mobile,
    hasTouch: mobile,
    locale: "zh-CN",
  });
  await context.addInitScript((selectedTheme) => {
    try {
      localStorage.setItem("tidelume-showcase-theme", selectedTheme);
      localStorage.setItem("tidelume-showcase-material", "glass");
    } catch {
      // ignore
    }
  }, theme);
  const page = await context.newPage();
  // Headless Chromium reports prefers-reduced-transparency: reduce on Windows.
  // Emulate a normal desktop so the material captures show the actual Gaussian glass.
  const cdp = await context.newCDPSession(page);
  await cdp.send("Emulation.setEmulatedMedia", {
    features: [
      { name: "prefers-reduced-motion", value: reducedMotion },
      { name: "prefers-reduced-transparency", value: "no-preference" },
    ],
  });
  page.on("pageerror", (error) => issues.push(`pageerror: ${error.message}`));
  page.on("console", (message) => {
    if (message.type() === "error") issues.push(`console: ${message.text()}`);
  });
  await page.goto(`${base}/#/${route}`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(450);
  return { context, page };
}

async function shot(name, route, theme, viewport, options = {}) {
  const { context, page } = await openPage(route, theme, viewport, options.reducedMotion ?? "reduce", options.mobile ?? false);
  if (options.scrollY) await page.evaluate((y) => window.scrollTo(0, y), options.scrollY);
  if (options.click) {
    for (const selector of options.click) {
      const locator = page.locator(selector).first();
      if (await locator.count()) await locator.click();
      await page.waitForTimeout(160);
    }
  }
  await page.waitForTimeout(250);
  const file = join(outDir, `${name}.png`);
  await page.screenshot({ path: file, fullPage: options.fullPage ?? false });
  await context.close();
  console.log(`captured ${name} (${viewport.width}×${viewport.height}${options.fullPage ? " full page" : ""})`);
}

const desktop = { width: 1440, height: 1000 };
const mobile = { width: 390, height: 844 };

await shot("overview-light", "overview", "light", desktop, { fullPage: true });
await shot("overview-dark", "overview", "dark", desktop, { fullPage: true });
await shot("components-light", "components", "light", desktop, { fullPage: false });
await shot("components-dark", "components", "dark", desktop, { fullPage: false, scrollY: 860 });
await shot("material-light", "material", "light", desktop, { fullPage: true });
await shot("material-dark", "material", "dark", desktop, { fullPage: false });
await shot("tokens-light", "tokens", "light", desktop, { fullPage: false });
await shot("start-light", "start", "light", desktop, { fullPage: true });
await shot("mobile-overview", "overview", "dark", mobile, { mobile: true, fullPage: false });
await shot("mobile-components", "components", "light", mobile, { mobile: true, fullPage: false, scrollY: 430 });

// Close desktop overlay states are captured opportunistically in a smoke pass.
await browser.close();
await new Promise((resolvePromise) => server.close(resolvePromise));

if (issues.length > 0) {
  console.error("Browser console/page errors detected:\n" + [...new Set(issues)].join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Screenshots written to ${outDir}`);
}
