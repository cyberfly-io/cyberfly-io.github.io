import { publicStatus, publicStatusScript } from "./public-status.mjs";
import { buildModels } from "./model-catalog.mjs";
import { availability } from "./availability.mjs";
import { renderPage } from "./render-site.mjs";

function breadcrumbLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, itemPath], idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name,
      item: `https://cyberfly.io${itemPath}`,
    })),
  };
}

export function buildDevPages() {
  buildModels();

  // Developer documentation.
  renderPage({
    filePath: "developers/index.html",
    canonicalPath: "/developers/",
    title: "Developer Documentation & API Quickstart — CyberFly",
    description:
      "Authenticate tenant keys, call OpenAI-compatible inference routes, provision isolated MicroVMs, and query distributed GraphQL data on self-hosted CyberFly nodes.",
    jsonLd: [
      breadcrumbLd([
        ["Home", "/"],
        ["Developers", "/developers/"],
      ]),
    ],
    mainHtml: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>Developers</span></nav>
        <h1>From idea to infrastructure.</h1>
        <p class="section-lead" style="max-width:66ch">Start with a gateway you operate or have permission to use. Explore the development-preview REST API alongside the GraphQL database and peer-to-peer blob interfaces.</p>
      </div>
    </section>

    <section class="section">
      <div class="container stack-lg">
        <div>
          <nav class="cluster" aria-label="Documentation topics"><a href="#getting-started">Getting started</a><a href="#authentication">Authentication</a><a href="#sdks">SDKs and examples</a><a href="#api-reference">API reference</a><a href="#inference">AI inference</a><a href="#embeddings">Embeddings</a><a href="#ocr">OCR</a><a href="#speech">Text to speech</a><a href="/compute/">Compute</a><a href="/database/">Database</a><a href="/storage/">Storage</a><a href="#errors">Errors and rate limits</a><a href="/security/">Security</a><a href="/nodes/">Node operation</a></nav>
          <h2 id="getting-started">Getting started</h2><p>Obtain a gateway URL and a tenant secret from its operator. Set CYBERFLY_GATEWAY to its HTTPS origin and CYBERFLY_API_KEY to the issued secret in your local environment. Begin with model discovery to see which manifests the gateway has loaded.</p>
          <h2 id="authentication">Authentication</h2>
          <p class="mt-1">Send the issued secret as <code>Authorization: Bearer &lt;secret&gt;</code> or <code>X-API-Key: &lt;secret&gt;</code>. The operator binds the secret to a tenant in server configuration. Chat and speech accept <code>X-Request-Id</code> for request identification. Keep credentials on your application server.</p>
        </div>

        <h2 id="sdks">SDKs and HTTP client examples</h2><p>Use these development-preview examples with standard HTTP clients. The JavaScript example runs on your server. Python uses requests and Rust uses reqwest with its JSON feature.</p>
        <div class="code-window" data-tabs>
          <div class="tab-bar">
            <div role="tablist" aria-label="SDK Language Examples">
              <button role="tab" type="button" id="tab-dev-curl" aria-selected="true" aria-controls="panel-dev-curl" tabindex="0">cURL</button>
              <button role="tab" type="button" id="tab-dev-py" aria-selected="false" aria-controls="panel-dev-py" tabindex="-1">Python</button>
              <button role="tab" type="button" id="tab-dev-js" aria-selected="false" aria-controls="panel-dev-js" tabindex="-1">JavaScript</button>
              <button role="tab" type="button" id="tab-dev-rust" aria-selected="false" aria-controls="panel-dev-rust" tabindex="-1">Rust (reqwest)</button>
            </div>
            <button type="button" class="copy-btn" data-copy-code>Copy</button>
          </div>
          <div role="tabpanel" id="panel-dev-curl" aria-labelledby="tab-dev-curl">
            <pre class="code-pre"><code>curl --fail-with-body "$CYBERFLY_GATEWAY/v1/models" -H "Authorization: Bearer $CYBERFLY_API_KEY"

curl --fail-with-body -X POST "$CYBERFLY_GATEWAY/v1/chat/completions" \
  -H "Authorization: Bearer $CYBERFLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"gemma-4-e4b-it-qat","messages":[{"role":"user","content":"Hello"}],"max_tokens":128}'</code></pre>
          </div>
          <div role="tabpanel" id="panel-dev-py" aria-labelledby="tab-dev-py" hidden="until-found">
            <pre class="code-pre"><code>import os, requests

res = requests.post(
    os.environ["CYBERFLY_GATEWAY"] + "/v1/embeddings",
    headers={"Authorization": f"Bearer {os.environ['CYBERFLY_API_KEY']}"},
    json={
        "model": "embeddinggemma-2",
        "mode": "query",
        "dimensions": 512,
        "input": "Decentralized inference node discovery"
    },
    timeout=30,
)
res.raise_for_status()
print(res.json())</code></pre>
          </div>
          <div role="tabpanel" id="panel-dev-js" aria-labelledby="tab-dev-js" hidden="until-found">
            <pre class="code-pre"><code>const response = await fetch(process.env.CYBERFLY_GATEWAY + "/v1/chat/completions", {
  method: "POST",
  headers: {
    "Authorization": \`Bearer \${process.env.CYBERFLY_API_KEY}\`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    model: "gemma-4-e4b-it-qat",
    messages: [{ role: "user", content: "Summarize P2P blob verification." }],
    max_tokens: 200,
  }),
});
if (!response.ok) throw new Error(await response.text());
const data = await response.json();</code></pre>
          </div>
          <div role="tabpanel" id="panel-dev-rust" aria-labelledby="tab-dev-rust" hidden="until-found">
            <pre class="code-pre"><code>let client = reqwest::Client::new();
let resp = client
    .post(format!("{}/v1/audio/speech", std::env::var("CYBERFLY_GATEWAY")?))
    .bearer_auth(std::env::var("CYBERFLY_API_KEY")?)
    .json(&amp;serde_json::json!({
        "model": "supertonic-3",
        "voice": "M1",
        "language": "auto",
        "input": "CyberFly decentralized audio test.",
        "response_format": "wav"
    }))
    .send()
    .await?.error_for_status()?;
let audio = resp.bytes().await?;
std::fs::write("speech.wav", audio)?;</code></pre>
          </div>
        </div>

        <h2 id="api-reference">API reference</h2><div class="table-wrap" tabindex="0">
          <table class="spec-table">
            <thead><tr><th>Method &amp; Route</th><th>Subsystem</th><th>Purpose</th></tr></thead>
            <tbody>
              <tr><td><code>GET /health</code>, <code>GET /ready</code></td><td>Node Control</td><td>Liveness and readiness probes</td></tr>
              <tr><td><code>GET /v1/models</code></td><td>AI Discovery</td><td>List the gateway registry and its loaded flags</td></tr>
              <tr id="inference"><td><code>POST /v1/chat/completions</code></td><td>LLM / Vision</td><td>Pass a messages array and a model ID. Enable SSE with <code>stream: true</code>. <a href="/models/gemma-4-e4b-it-qat/">Chat example</a></td></tr>
              <tr id="embeddings"><td><code>POST /v1/embeddings</code>, <code>/v1/embeddings/multimodal</code></td><td>Embeddings</td><td>Pass a string or an array of strings and choose 128, 256, 512 or 768 dimensions. <a href="/models/embeddinggemma-2/">Embedding example</a></td></tr>
              <tr id="ocr"><td><code>POST /v1/ocr</code></td><td>Vision / PDF</td><td>Supply MIME type, base64 file data, language and profile. Read <code>text</code> and <code>lines.lines</code> for geometry. <a href="/models/pp-ocrv5/">OCR example</a></td></tr>
              <tr id="speech"><td><code>POST /v1/audio/speech</code></td><td>Speech</td><td>Select model, language, voice and response format. Read the binary response as audio. <a href="/models/mithi-tiny/">Mithi Tiny example</a></td></tr>
              <tr><td><code>POST /v1/requests/{id}/cancel</code></td><td>Scheduler</td><td>Propagate cancellation to active worker</td></tr>
              <tr><td><code>GET|POST /v1/compute/instances</code></td><td>Compute</td><td>List or lease Firecracker KVM MicroVMs</td></tr>
              <tr><td><code>POST /blobs/upload</code>, <code>GET /blobs/{hash}</code></td><td>Storage</td><td>Upload/fetch Iroh Blobs by BLAKE3 hash</td></tr>
              <tr><td><code>POST /graphql</code>, <code>GET /ws</code></td><td>Distributed database</td><td>Signed key-value writes, queries, and event filters</td></tr>
            </tbody>
          </table>
        </div>
        <div id="errors"><h2>Errors and rate limits</h2><p>Versioned REST errors carry <code>error.message</code>, <code>error.type</code> and <code>error.code</code>. Correct invalid input on 400, check the credential and tenant on 401, and back off on 429. The operator configures request and token budgets. A loaded model, sufficient memory and an eligible worker are required for execution.</p><p><a href="/models/">Model profiles and per-model examples</a> · <a href="/compute/">Compute leases</a> · <a href="/database/">GraphQL data examples</a> · <a href="/storage/">Blob transfers</a></p></div>
      </div>
    </section>`,
  });

  // API playground.
  renderPage({
    filePath: "playground/index.html",
    canonicalPath: "/playground/",
    title: "Interactive API Playground — CyberFly",
    description:
      "Connect your browser directly to a CyberFly gateway node or inspect request payloads in offline Preview Mode for Chat, Embeddings, OCR, and Speech.",
    jsonLd: [
      breadcrumbLd([
        ["Home", "/"],
        ["Playground", "/playground/"],
      ]),
    ],
    extraScripts: [
      '<script src="/js/gateway.js" defer></script>',
      '<script src="/js/playground.js" defer></script>',
    ],
    mainHtml: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>Playground</span></nav>
        <div class="cluster">
          <span id="pg-conn-status" class="badge badge-preview">Developer Preview</span>
        </div>
        <h1 class="mt-2">Interactive API Playground</h1>
        <p role="status" id="pg-conn-detail" class="section-lead" style="max-width:68ch">Enter a CyberFly gateway base URL (for example <code>http://127.0.0.1:31003</code>) to execute real API requests. When disconnected, submissions inspect prepared payloads locally without fabricating AI responses.</p>
      </div>
    </section>

    <section class="section" data-playground>
      <div class="container stack-lg">
        <div class="card-elevated grid-3">
          <div>
            <label class="field-label" for="pg-endpoint">Gateway Base URL</label>
            <input class="input" id="pg-endpoint" type="url" placeholder="http://127.0.0.1:31003" />
          </div>
          <div>
            <label class="field-label" for="pg-apikey">Tenant API Key (Optional)</label>
            <input class="input" id="pg-apikey" type="password" placeholder="Issued secret" autocomplete="off" />
          </div>
          <div style="display:flex;align-items:flex-end">
            <button type="button" id="pg-connect-btn" class="btn btn-primary" style="width:100%">Verify Gateway</button>
          </div>
        </div>

        <div class="surface-tabs" data-tabs>
          <div class="tab-bar">
            <div role="tablist" aria-label="Playground Inference Modes">
              <button role="tab" type="button" id="tab-pg-chat" aria-selected="true" aria-controls="panel-pg-chat" tabindex="0">Chat</button>
              <button role="tab" type="button" id="tab-pg-emb" aria-selected="false" aria-controls="panel-pg-emb" tabindex="-1">Embeddings</button>
              <button role="tab" type="button" id="tab-pg-ocr" aria-selected="false" aria-controls="panel-pg-ocr" tabindex="-1">OCR</button>
              <button role="tab" type="button" id="tab-pg-tts" aria-selected="false" aria-controls="panel-pg-tts" tabindex="-1">Speech (TTS)</button>
            </div>
          </div>

          <div role="tabpanel" id="panel-pg-chat" aria-labelledby="tab-pg-chat" style="padding:1.5rem">
            <form id="pg-chat-form" class="grid-2">
              <div class="stack-md">
                <div>
                  <label class="field-label" for="pg-chat-model">Model</label>
                  <select class="select" id="pg-chat-model">
                    <option value="gemma-4-e4b-it-qat">gemma-4-e4b-it-qat</option>
                    <option value="gemma-4-e2b-it-litert-lm">Gemma 4 E2B · edge profile</option>
                  </select>
                </div>
                <div>
                  <label class="field-label" for="pg-chat-max-tokens">Max Tokens (1–8192)</label>
                  <input class="input" id="pg-chat-max-tokens" required type="number" min="1" max="8192" value="256" />
                </div>
                <div>
                  <label class="field-label" for="pg-chat-temperature">Temperature</label><input class="input" id="pg-chat-temperature" type="number" min="0" max="2" step="0.1" value="0.7" required>
                  <label class="field-label" for="pg-chat-prompt">User Prompt</label>
                  <textarea required class="textarea" id="pg-chat-prompt">Explain how Iroh Blobs verify model weights across CyberFly peers.</textarea>
                </div>
                <button type="submit" class="btn btn-primary">Run Chat Request</button><div class="cluster"><button class="btn btn-secondary" type="button" id="pg-chat-stop" disabled>Stop generation</button><button class="btn btn-secondary" type="button" id="pg-chat-reset">Reset conversation</button></div><details><summary>Conversation history</summary><ol id="pg-chat-history"></ol></details>
              </div>
              <div>
                <div class="field-label">Response / Prepared Payload</div>
                <pre aria-label="Chat response" id="pg-chat-output" class="code-pre" style="min-height:260px;border-radius:8px;border:1px solid var(--border-subtle)">Submit to inspect the exact payload or execute against your gateway.</pre>
              </div>
            </form>
          </div>

          <div role="tabpanel" id="panel-pg-emb" aria-labelledby="tab-pg-emb" hidden="until-found" style="padding:1.5rem">
            <form id="pg-emb-form" class="grid-2">
              <div class="stack-md">
                <div class="grid-2">
                  <div>
                    <label class="field-label" for="pg-emb-mode">Mode</label>
                    <select class="select" id="pg-emb-mode">
                      <option value="query">query</option>
                      <option value="document">document</option>
                    </select>
                  </div>
                  <div>
                    <label class="field-label" for="pg-emb-dims">Dimensions</label>
                    <select class="select" id="pg-emb-dims">
                      <option value="768">768</option>
                      <option value="512">512</option>
                      <option value="256">256</option>
                      <option value="128">128</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label class="field-label" for="pg-emb-model">Model</label><select class="select" id="pg-emb-model"><option>embeddinggemma-2</option><option>embeddinggemma-2-text-270m-litert-lm</option></select><label class="field-label" for="pg-emb-compare">Comparison text (optional)</label><input class="input" id="pg-emb-compare"><label class="field-label" for="pg-emb-input">Source text</label>
                  <textarea required class="textarea" id="pg-emb-input">Distributed vector retrieval over peer-to-peer nodes</textarea>
                </div>
                <button type="submit" class="btn btn-primary">Generate Embedding</button>
              </div>
              <div>
                <div class="field-label">Response / Prepared Payload</div>
                <pre role="status" id="pg-emb-output" class="code-pre" style="min-height:260px;border-radius:8px;border:1px solid var(--border-subtle)">Submit to inspect payload or execute POST /v1/embeddings.</pre>
              </div>
            </form>
          </div>

          <div role="tabpanel" id="panel-pg-ocr" aria-labelledby="tab-pg-ocr" hidden="until-found" style="padding:1.5rem">
            <form id="pg-ocr-form" class="grid-2">
              <div class="stack-md">
                <div class="grid-2">
                  <div>
                    <label class="field-label" for="pg-ocr-model">Model</label>
                    <select class="select" id="pg-ocr-model">
                      <option value="pp-ocrv5-6-ncnn">pp-ocrv5-6-ncnn</option>
                      <option value="pp-ocrv5">pp-ocrv5</option>
                    </select>
                  </div>
                  <div>
                    <label class="field-label" for="pg-ocr-profile">Profile</label>
                    <select class="select" id="pg-ocr-profile">
                      <option value="v6_small">v6_small</option>
                      <option value="v6_tiny">v6_tiny</option>
                      <option value="v6_medium">v6_medium</option>
                      <option value="v5">v5</option>
                      <option value="mobile">mobile</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label class="field-label" for="pg-ocr-lang">Language Hint</label>
                  <select class="select" id="pg-ocr-lang">
                    <option value="ta">Tamil (ta)</option>
                    <option value="en">English (en)</option>
                    <option value="te">Telugu (te)</option>
                    <option value="hi">Hindi (hi)</option>
                    <option value="ar">Arabic (ar)</option>
                  </select>
                </div>
                <div>
                  <label class="field-label" for="pg-ocr-file">Image or PDF Document</label>
                  <input class="input" id="pg-ocr-file" type="file" accept="image/png,image/jpeg,image/webp,application/pdf" />
                </div>
                <button type="submit" class="btn btn-primary">Run Document OCR</button>
              </div>
              <div class="stack-md">
                <canvas hidden aria-label="Uploaded image with detected text outlines" id="pg-ocr-canvas" style="border:1px solid var(--border-subtle);border-radius:8px;max-width:100%;height:auto;background:var(--bg-code)"></canvas>
                <pre role="status" id="pg-ocr-output" class="code-pre" style="min-height:180px;border-radius:8px;border:1px solid var(--border-subtle)">Select an image/PDF and run OCR to render bounding boxes and JSON regions.</pre>
              </div>
            </form>
          </div>

          <div role="tabpanel" id="panel-pg-tts" aria-labelledby="tab-pg-tts" hidden="until-found" style="padding:1.5rem">
            <form id="pg-tts-form" class="grid-2">
              <div class="stack-md">
                <div class="grid-3">
                  <div>
                    <label class="field-label" for="pg-tts-model">Model</label>
                    <select class="select" id="pg-tts-model">
                      <option value="supertonic-3">supertonic-3</option>
                      <option value="mithi-tiny">mithi-tiny</option>
                    </select>
                  </div>
                  <div>
                    <label class="field-label" for="pg-tts-voice">Voice</label>
                    <select class="select" id="pg-tts-voice">
                      <option value="M1">M1</option>
                      <option value="M2">M2</option>
                      <option value="F1">F1</option>
                      <option value="F2">F2</option>
                    </select>
                  </div>
                  <div>
                    <label class="field-label" for="pg-tts-speed">Speed</label>
                    <input class="input" id="pg-tts-speed" type="number" step="0.05" min="0.5" max="1.6" value="1.0" />
                  </div>
                </div>
                <div>
                  <label class="field-label" for="pg-tts-lang">Language</label>
                  <select class="select" id="pg-tts-lang">
                    <option value="auto">auto</option>
                    <option value="en">en</option>
                    <option value="ta">ta</option>
                  </select>
                </div>
                <div>
                  <label class="field-label" for="pg-tts-input">Input Text</label>
                  <textarea required class="textarea" id="pg-tts-input">Welcome to CyberFly open decentralized cloud infrastructure.</textarea>
                </div>
                <button type="submit" class="btn btn-primary">Synthesize Speech</button>
              </div>
              <div class="stack-md">
                <div class="field-label">Audio Output &amp; Status</div>
                <pre role="status" id="pg-tts-output" class="code-pre" style="min-height:160px;border-radius:8px;border:1px solid var(--border-subtle)">Submit to inspect payload or stream WAV audio from POST /v1/audio/speech.</pre>
                <audio id="pg-tts-audio" controls hidden style="width:100%"></audio>
                <a id="pg-tts-download" class="btn btn-secondary btn-sm" download="cyberfly-speech.wav" hidden>Download WAV</a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>`,
  });

  // Network explorer.
  renderPage({
    filePath: "network/index.html",
    canonicalPath: "/network/",
    title: "Network Explorer — CyberFly",
    description:
      "Inspect live node health, peer capability advertisements, active capacity slots, and served models directly from a connected CyberFly gateway.",
    jsonLd: [
      breadcrumbLd([
        ["Home", "/"],
        ["Network Explorer", "/network/"],
      ]),
    ],
    extraScripts: [
      '<script src="/js/gateway.js" defer></script>',
      publicStatusScript,
      '<script src="/js/network.js" defer></script>',
    ],
    mainHtml: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>Network</span></nav>
        <h1>Network Explorer</h1>
        <p class="section-lead" style="max-width:66ch">Live peer discovery and node capacity read directly from <code>/health</code>, <code>/v1/nodes</code>, <code>/v1/capacity</code>, and <code>/v1/models</code>.</p>
      </div>
    </section>

    <section class="section" data-network-explorer>
      <div class="container stack-lg">
        <div class="card-elevated grid-sidebar">
          <div>
            <label class="field-label" for="net-endpoint">Gateway Base URL</label>
            <input class="input" id="net-endpoint" type="url" placeholder="https://your-gateway" /><label class="field-label" for="net-apikey">Gateway secret (if required)</label><input class="input" id="net-apikey" type="password" autocomplete="off">
          </div>
          <div style="display:flex;align-items:flex-end">
            <button type="button" id="net-refresh-btn" class="btn btn-primary" style="width:100%">Query Live Telemetry</button>
          </div>
        </div>

        ${publicStatus}
        <div id="net-state-banner" role="status" class="callout">Telemetry unavailable.</div>
        <p id="net-updated"></p><h2>Gateway readings</h2><p>Hardware and runtime readings describe the connected gateway. Peer advertisements reflect the gateway’s current view of the network.</p>
        <dl class="grid-3" id="net-metrics"></dl><div><label for="net-ram-meter">Available host memory</label> <meter hidden id="net-ram-meter"></meter> <span id="net-ram-text">Telemetry unavailable.</span></div>
        <h2>Peer advertisements</h2><label>Filter peers<input class="input" id="net-filter" type="search" placeholder="Node ID, platform or model"></label>
        <div class="table-wrap" tabindex="0"><table class="spec-table"><thead><tr><th>Node ID</th><th>Platform</th><th>Models</th><th>Free slots</th><th>Advertised at</th></tr></thead><tbody id="net-nodes-tbody"><tr><td colspan="5">Telemetry unavailable.</td></tr></tbody></table></div>
        <div class="cluster"><button class="btn btn-secondary" id="net-prev" type="button" disabled>Previous</button><span role="status" id="net-page"></span><button class="btn btn-secondary" id="net-next" type="button" disabled>Next</button></div>
      </div>
    </section>`,
  });

  // Product availability.
  renderPage({
    filePath: "status/index.html",
    extraScripts: [publicStatusScript],
    canonicalPath: "/status/",
    title: "Platform Component Status — CyberFly",
    description:
      "Transparent component availability across control plane, P2P storage, native AI inference, KVM MicroVM compute, and mobile edge runtimes.",
    jsonLd: [
      breadcrumbLd([
        ["Home", "/"],
        ["Status", "/status/"],
      ]),
    ],
    mainHtml: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>Status</span></nav>
        <h1>Platform Component Status</h1>
        ${publicStatus}
        <p class="section-lead" style="max-width:66ch">Current engineering maturity by subsystem. For live cluster health telemetry, connect a gateway on the <a href="/network/">Network Explorer</a>.</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="table-wrap" tabindex="0">
          <table class="spec-table">
            <thead><tr><th>Subsystem</th><th>Scope</th><th>Status</th></tr></thead>
            <tbody>
              ${Object.entries(availability)
                .map(
                  ([name, entry]) =>
                    `<tr><th scope="row">${name === "ai" ? "AI" : name[0].toUpperCase() + name.slice(1)}</th><td>${entry.detail}</td><td><span class="badge badge-preview">${entry.status}</span></td></tr>`,
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>`,
  });

  // Hardware requirements.
  renderPage({
    filePath: "hardware/index.html",
    canonicalPath: "/hardware/",
    title: "Hardware Requirements & Node Sizing — CyberFly",
    description:
      "CPU, memory, storage, and virtualization guidelines for CyberFly storage nodes, AI inference workers, KVM compute hosts, and single-board computers.",
    jsonLd: [
      breadcrumbLd([
        ["Home", "/"],
        ["Hardware", "/hardware/"],
      ]),
    ],
    mainHtml: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>Hardware</span></nav>
        <h1>Hardware &amp; Infrastructure Sizing</h1>
        <p class="section-lead" style="max-width:66ch">Match hardware capability cleanly to node role without overprovisioning.</p>
      </div>
    </section>

    <section class="section">
      <div class="container grid-3">
        <article class="card">
          <h3>Edge &amp; SBC Nodes</h3>
          <p>Raspberry Pi 4/5 or compact ARM/x86 VPS instances running storage-only and signed telemetry messaging.</p>
          <p class="mono" style="font-size:0.8rem">Capacity depends on local data and retention.</p>
        </article>
        <article class="card">
          <h3>AI Inference Workers</h3>
          <p>Linux dedicated servers need memory for model weights, context caches and the host operating system.</p>
          <p class="mono" style="font-size:0.8rem">See the <a href="/models/">model registry</a> for per-profile memory estimates.</p>
        </article>
        <article class="card">
          <h3>MicroVM Compute Hosts</h3>
          <p>Bare-metal Linux hosts exposing <code>/dev/kvm</code> with verified Firecracker + Jailer binaries and space for approved images and workspaces.</p>
          <p class="mono" style="font-size:0.8rem">Hardware Virtualization (AMD-V / VT-x) &middot; /dev/kvm &middot; Unprivileged Jailer</p>
        </article>
      </div>
    </section>`,
  });
}
