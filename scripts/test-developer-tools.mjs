import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require(
  process.env.PLAYWRIGHT_MODULE || "playwright-core",
);
const base = new URL(process.argv[2] || "http://127.0.0.1:8737/");
assert(["localhost", "127.0.0.1", "[::1]"].includes(base.hostname));
const origin = "https://gateway.example";
const browser = await chromium.launch({
  channel: process.env.CHROME_PATH ? undefined : "chrome",
  executablePath: process.env.CHROME_PATH,
});
const page = await browser.newPage({ reducedMotion: "reduce" });
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
const answers = {};
const requests = [];
const go = (route) => page.goto(new URL(route, base).href);
const click = (id) => page.locator("#" + id).click();
const fill = (id, text) => page.locator("#" + id).fill(text);
async function contains(id, text) {
  await page.waitForFunction(
    ([id, text]) => document.getElementById(id).textContent.includes(text),
    [id, text],
  );
}
await page.route(origin + "/**", async (route) => {
  const req = route.request(),
    path = new URL(req.url()).pathname;
  requests.push({ path, body: req.postDataJSON(), headers: req.headers() });
  const reply = answers[path] || {
    status: 404,
    body: "Unconfigured test fixture",
  };
  await route.fulfill(reply);
});
try {
  await go("/models/");
  await fill("model-search", "Mithi");
  await contains("model-count", "1 profile");
  await page.locator("#model-category").selectOption("Vision");
  await contains("model-count", "No matching models");
  await fill("model-search", "");
  await contains("model-count", "4 profiles");
  await page
    .getByRole("link", { name: "Gemma 4 E4B IT QAT", exact: true })
    .click();
  assert.match(await page.title(), /Gemma 4 E4B/);

  await go("/playground/");
  await page.locator("#pg-chat-form button[type=submit]").click();
  await contains("pg-chat-output", "prepared locally");
  assert.equal(requests.length, 0);
  await fill("pg-endpoint", origin);
  await fill("pg-apikey", "fixture-secret");
  answers["/v1/models"] = {
    json: { data: [{ id: "gemma-4-e4b-it-qat", loaded: true }] },
  };
  await click("pg-connect-btn");
  await contains("pg-conn-status", "Connected");
  answers["/v1/chat/completions"] = {
    contentType: "text/event-stream",
    body: 'data: {"choices":[{"delta":{"content":"Fixture output"}}]}\n\ndata: [DONE]\n\n',
  };
  await page.locator("#pg-chat-form button[type=submit]").click();
  await contains("pg-chat-history", "Fixture output");
  await fill("pg-chat-prompt", "Follow up");
  await page.locator("#pg-chat-form button[type=submit]").click();
  await contains("pg-chat-history", "Follow up");
  assert.equal(requests.at(-1).body.messages.length, 3);
  await click("pg-chat-reset");
  assert.equal(await page.locator("#pg-chat-history li").count(), 0);
  await click("tab-pg-emb");
  await fill("pg-emb-compare", "Peer routing");
  answers["/v1/embeddings"] = {
    json: { data: [{ embedding: [1, 0] }, { embedding: [0, 1] }] },
  };
  await page.locator("#pg-emb-form button[type=submit]").click();
  await contains("pg-emb-output", "0.000000");
  await click("tab-pg-tts");
  await page.locator("#pg-tts-model").selectOption("mithi-tiny");
  assert.equal(await page.locator("#pg-tts-voice").inputValue(), "satvik");
  answers["/v1/audio/speech"] = {
    status: 429,
    json: { error: { message: "Fixture rate limit" } },
  };
  await page.locator("#pg-tts-form button[type=submit]").click();
  await contains("pg-tts-output", "429");
  await click("tab-pg-ocr");
  await page
    .locator("#pg-ocr-file")
    .setInputFiles({
      name: "fixture.png",
      mimeType: "image/png",
      buffer: Buffer.from(
        "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Wl6tmkAAAAASUVORK5CYII=",
        "base64",
      ),
    });
  answers["/v1/ocr"] = {
    json: {
      text: "Test",
      lines: {
        lines: [
          {
            box_points: [
              { x: 0, y: 0 },
              { x: 1, y: 0 },
              { x: 1, y: 1 },
              { x: 0, y: 1 },
            ],
          },
        ],
      },
    },
  };
  await page.locator("#pg-ocr-form button[type=submit]").click();
  await contains("pg-ocr-output", "Test");
  await page.locator("#pg-ocr-canvas").waitFor({ state: "visible" });
  assert.equal(
    requests
      .filter((r) => r.path.startsWith("/v1/"))
      .every((r) => r.headers.authorization === "Bearer fixture-secret"),
    true,
  );

  await go("/network/");
  await contains("net-state-banner", "Telemetry unavailable.");
  await fill("net-endpoint", origin);
  await fill("net-apikey", "fixture-secret");
  answers["/health"] = { body: "OK" };
  answers["/v1/nodes"] = {
    json: {
      nodes: Array.from({ length: 12 }, (_, i) => ({
        node_id: "fixture-" + i,
        platform: "server",
        free_inference_slots: i,
        free_vm_slots: 1,
        timestamp_ms: 1000,
        models: [],
      })),
    },
  };
  answers["/v1/capacity"] = {
    json: {
      admission: { free_inference_slots: 4 },
      active_vms: 0,
      hardware: { available_ram_bytes: 10, total_ram_bytes: 100 },
    },
  };
  await click("net-refresh-btn");
  await contains("net-state-banner", "snapshot received");
  await contains("net-page", "1 of 2");
  await click("net-next");
  await contains("net-nodes-tbody", "fixture-11");
  await fill("net-filter", "fixture-11");
  await contains("net-page", "1 of 1");
  assert.equal(await page.locator("#net-nodes-tbody tr").count(), 1);
  answers["/v1/nodes"] = { json: { nodes: [] } };
  await fill("net-filter", "");
  await click("net-refresh-btn");
  await contains("net-nodes-tbody", "no peer advertisements");
  for (const k of Object.keys(answers)) delete answers[k];
  await click("net-refresh-btn");
  await contains("net-state-banner", "Check the gateway");
  assert.equal(await page.locator("#net-updated").textContent(), "");
  assert.deepEqual(errors, []);
  console.log(
    "Passed model search, category filters, detail links, offline preview, secret authentication, SSE, conversation history/reset, vector comparison, OCR overlay, TTS controls, request errors, telemetry states, filtering and pagination using intercepted browser fixtures.",
  );
} finally {
  await browser.close();
}
