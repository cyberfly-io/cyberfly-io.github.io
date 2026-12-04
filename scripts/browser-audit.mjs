import fs from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require(
  process.env.PLAYWRIGHT_MODULE || "playwright-core",
);
const axeScript =
  process.env.AXE_SCRIPT || require.resolve("axe-core/axe.min.js");
const base = new URL(process.argv[2] || "http://127.0.0.1:8737/");
if (!["127.0.0.1", "localhost", "[::1]"].includes(base.hostname)) {
  throw new Error("Run browser checks against a local review server.");
}
const output = path.resolve(process.argv[3] || ".temp/browser");
await fs.mkdir(output, { recursive: true });
const sitemap = await (await fetch(new URL("/sitemap.xml", base))).text();
const routes = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
  (match) => new URL(match[1]).pathname,
);
const productRoutes = ["/ai/", "/compute/", "/database/", "/storage/"];
const widths = [360, 390, 768, 1440, 1920];
const results = {
  chrome: "",
  widths,
  layouts: [],
  accessibility: [],
  runtimeErrors: [],
  keyboard: {},
  screenshots: [],
};
async function inspectAccessibility(page) {
  await page.addScriptTag({ path: axeScript });
  return await page.evaluate(async () => {
    const result = await axe.run(document, {
      runOnly: {
        type: "tag",
        values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
      },
    });
    return result.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      nodes: v.nodes.map((n) => ({
        target: n.target,
        reason: n.failureSummary,
      })),
    }));
  });
}
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  channel: process.env.CHROME_PATH ? undefined : "chrome",
  headless: true,
});
try {
  results.chrome = browser.version();
  const page = await browser.newPage({
    reducedMotion: "reduce",
    colorScheme: "dark",
  });
  page.on("pageerror", (error) =>
    results.runtimeErrors.push({ url: page.url(), error: error.message }),
  );
  for (const route of routes) {
    await page.setViewportSize({ width: 1440, height: 900 });
    const response = await page.goto(new URL(route, base).href, {
      waitUntil: "domcontentloaded",
    });
    await page.evaluate(() => document.fonts.ready);
    for (const width of widths) {
      await page.setViewportSize({ width, height: width < 400 ? 844 : 900 });
      await page.evaluate(
        () =>
          new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(resolve)),
          ),
      );
      const layout = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth > innerWidth,
        offenders:
          document.documentElement.scrollWidth > innerWidth
            ? [...document.querySelectorAll("main *")]
                .filter(
                  (el) =>
                    el.getBoundingClientRect().right > innerWidth + 1 &&
                    getComputedStyle(el).position !== "absolute",
                )
                .slice(0, 5)
                .map((el) => el.tagName + "." + el.className)
            : [],
        brokenImages: [...document.images]
          .filter((img) => img.complete && !img.naturalWidth)
          .map((img) => img.getAttribute("src")),
      }));
      results.layouts.push({
        route,
        width,
        status: response.status(),
        ...layout,
      });
      if (
        (productRoutes.includes(route) || route === "/") &&
        [390, 1440].includes(width)
      ) {
        const file =
          (route.replaceAll("/", "") || "home") + "-" + width + ".png";
        await page.screenshot({
          path: path.join(output, file),
          animations: "disabled",
          fullPage: true,
        });
        results.screenshots.push(file);
      }
    }
    await page.setViewportSize({ width: 1440, height: 900 });
    const violations = await inspectAccessibility(page);
    results.accessibility.push({ route, violations });
    console.log(route, violations.map((v) => v.id).join(", ") || "axe clear");
  }
  await page.goto(base.href);
  const toggle = page.locator("[data-theme-toggle]");
  if (await toggle.count()) {
    await toggle.click();
    await page.reload();
    results.keyboard.themePersists =
      (await page
        .locator('meta[name="color-scheme"]')
        .getAttribute("content")) === "light";
  }
  await page.setViewportSize({ width: 390, height: 844 });
  results.mobileLight = [];
  for (const route of routes.filter((route) => !route.endsWith(".html"))) {
    await page.goto(new URL(route, base).href);
    results.mobileLight.push({
      route,
      violations: await inspectAccessibility(page),
    });
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(base.href);
  const trigger = page.locator(".nav-dropdown-trigger").first();
  if (await trigger.count()) {
    await trigger.focus();
    await page.keyboard.press("Enter");
    const menu = page.locator(
      "#" + (await trigger.getAttribute("aria-controls")),
    );
    results.keyboard.dropdownOpens = await menu.isVisible();
    await page.keyboard.press("Tab");
    results.keyboard.dropdownLinksFocusable = await page.evaluate(() =>
      document.activeElement.matches(".nav-dropdown-panel a"),
    );
    await page.keyboard.press("Escape");
    results.keyboard.escapeDismisses = !(await menu.isVisible());
  }
  await page.setViewportSize({ width: 360, height: 844 });
  const mobile = page.locator(".nav-mobile-trigger");
  await mobile.waitFor({ state: "visible" });
  {
    await mobile.focus();
    await page.keyboard.press("Enter");
    results.keyboard.mobileMenu = await page.locator("#mobile-nav").isVisible();
    await page.keyboard.press("Escape");
  }
} finally {
  await fs.writeFile(
    path.join(output, "browser.json"),
    JSON.stringify(results, null, 2),
  );
  await browser.close();
}
const failed =
  results.layouts.some(
    (l) => l.status !== 200 || l.overflow || l.brokenImages.length,
  ) ||
  results.runtimeErrors.length ||
  results.accessibility.some((a) => a.violations.length) ||
  results.mobileLight.some((a) => a.violations.length) ||
  Object.values(results.keyboard).includes(false);
if (failed) process.exitCode = 1;
