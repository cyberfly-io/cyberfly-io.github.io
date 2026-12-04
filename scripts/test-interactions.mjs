import assert from "node:assert/strict";
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)(
  process.env.PLAYWRIGHT_MODULE || "playwright-core",
);
const base = new URL(process.argv[2] || "http://127.0.0.1:8737/");
if (!["127.0.0.1", "localhost", "[::1]"].includes(base.hostname))
  throw Error("Use a local review server.");
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const context = await browser.newContext({
    permissions: ["clipboard-read", "clipboard-write"],
  });
  const page = await context.newPage();
  page.setDefaultTimeout(5000);
  const visit = (route) => page.goto(new URL(route, base).href);
  const element = (id) => page.locator("#" + id);
  const text = async (id, expected) => {
    await page.waitForFunction(
      ([id, s]) => document.getElementById(id)?.textContent.includes(s),
      [id, expected],
    );
  };
  for (const [from, to] of [
    ["#token", "/token/"],
    ["#tokenomics", "/token/"],
    ["#roadmap", "/roadmap/"],
    ["#solutions", "/#capabilities"],
  ]) {
    await visit("/" + from);
    await page.waitForURL(new URL(to, base).href);
  }
  console.log("Legacy fragment routing passed");
  await visit("/developers/");
  const tabs = page.locator('[role="tablist"]').first().getByRole("tab");
  await tabs.first().focus();
  await page.keyboard.press("ArrowRight");
  assert.equal(await tabs.nth(1).getAttribute("aria-selected"), "true");
  const copy = page.locator("[data-copy-code]").first();
  await copy.click();
  assert.match(
    await page.evaluate(() => navigator.clipboard.readText()),
    /import/,
  );
  console.log("Documentation keyboard tabs and copying passed");
  await visit("/models/");
  await element("model-category").selectOption("Text to speech");
  assert.equal(
    await page.locator("[data-model-categories]:visible").count(),
    2,
  );
  await element("model-search").fill("mithi");
  assert.equal(
    await page.locator("[data-model-categories]:visible").count(),
    1,
  );
  await element("model-search").fill("unmatched search");
  await text("model-count", "No matching models");
  console.log("Catalog category, search and empty state passed");

  // Interception is confined to this browser test. No fixture resides in the website bundle.
  const fixtureBase = base.origin + "/fixture";
  let rejectRequests = false,
    peerCount = 12;
  await page.route("**/fixture/**", async (route) => {
    const pathname = new URL(route.request().url()).pathname.replace(
      "/fixture",
      "",
    );
    const json = (data) => route.fulfill({ json: data });
    if (rejectRequests)
      return route.fulfill({
        status: 503,
        body: "Fixture gateway unavailable",
      });
    if (pathname === "/v1/models") return json({ data: [] });
    if (pathname === "/v1/nodes")
      return json({
        nodes: Array.from({ length: peerCount }, (_, i) => ({
          node_id: "test-peer-" + i,
          platform: "linux",
          models: [],
        })),
      });
    if (pathname === "/health") return route.fulfill({ body: "OK" });
    if (pathname === "/v1/chat/completions")
      return route.fulfill({
        contentType: "text/event-stream",
        body: 'data: {"choices":[{"delta":{"content":"test fragment"}}]}\n\ndata: [DONE]\n\n',
      });
    if (pathname === "/v1/embeddings")
      return json({ data: [{ embedding: [1, 0] }, { embedding: [1, 0] }] });
    return json({});
  });
  await visit("/network/");
  await text("net-state-banner", "Telemetry unavailable.");
  await element("net-endpoint").fill(fixtureBase);
  await element("net-refresh-btn").click();
  await text("net-updated", "Last updated");
  await text("net-page", "Page 1 of 2");
  await element("net-next").click();
  await text("net-page", "Page 2 of 2");
  await element("net-filter").fill("test-peer-11");
  assert.equal(await element("net-nodes-tbody").locator("tr").count(), 1);
  await element("net-filter").fill("");
  peerCount = 0;
  await element("net-refresh-btn").click();
  await text("net-nodes-tbody", "no peer advertisements");
  rejectRequests = true;
  await element("net-refresh-btn").click();
  await text("net-state-banner", "Check the gateway URL");
  assert.equal(await element("net-updated").textContent(), "");
  console.log(
    "Explorer disconnected, gateway results, filtering, pagination, empty and failure states passed",
  );
  await visit("/playground/");
  await element("pg-chat-form").locator('[type="submit"]').click();
  await text("pg-chat-output", "Developer preview");
  await element("pg-chat-max-tokens").fill("0");
  assert.equal(
    await element("pg-chat-form").evaluate((form) => form.checkValidity()),
    false,
  );
  await element("pg-chat-max-tokens").fill("256");
  await element("pg-endpoint").fill(fixtureBase);
  await element("pg-connect-btn").click();
  await text("pg-conn-status", "failed");
  rejectRequests = false;
  await element("pg-connect-btn").click();
  await text("pg-conn-status", "Connected");
  await element("pg-chat-form").locator('[type="submit"]').click();
  await text("pg-chat-history", "test fragment");
  await element("pg-chat-reset").click();
  assert.equal(await element("pg-chat-history").innerText(), "");
  await element("tab-pg-emb").click();
  await element("pg-emb-compare").fill("compare");
  await element("pg-emb-form").locator('[type="submit"]').click();
  await text("pg-emb-output", "1.000000");
  await element("tab-pg-ocr").click();
  await element("pg-ocr-form").locator('[type="submit"]').click();
  await text("pg-ocr-output", "Select an image");
  await element("tab-pg-tts").click();
  await element("pg-tts-model").selectOption("supertonic-3");
  assert.equal(await element("pg-tts-voice").locator("option").count(), 10);
  console.log(
    "Playground preview, validation, gateway errors, SSE, reset, embeddings, OCR selection and voices passed",
  );
  await visit("/console/#models");
  await page.locator('[data-action="models"]').click();
  await text("console-status", "gateway");
  await visit("/console/#billing");
  assert.match(await element("billing").innerText(), /unavailable/i);
  console.log("Console section routing and missing connection states passed");
} finally {
  await browser.close();
}
