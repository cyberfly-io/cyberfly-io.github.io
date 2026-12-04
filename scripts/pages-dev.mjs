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
  // 1. /models/
  renderPage({
    filePath: "models/index.html",
    canonicalPath: "/models/",
    title: "AI Model Catalog — CyberFly",
    description:
      "Verified open-weight AI models supported across CyberFly runtime backends: Gemma 4 E4B IT QAT, EmbeddingGemma 2, PP-OCRv5/v6, Mithi Tiny, Supertonic 3, and LiteRT-LM mobile profiles.",
    jsonLd: [
      breadcrumbLd([
        ["Home", "/"],
        ["Model Catalog", "/models/"],
      ]),
    ],
    mainHtml: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>Models</span></nav>
        <h1>Model Catalog</h1>
        <p class="section-lead" style="max-width:66ch">Pinned open-weight assets across native desktop backends (<code>llama.cpp</code>, NCNN, ONNX Runtime) and opt-in mobile runtimes (<code>LiteRT-LM</code>). Upstream model licenses apply per checkpoint.</p>
      </div>
    </section>

    <section class="section">
      <div class="container grid-2">
        <article class="card">
          <div class="cluster" style="justify-content:space-between">
            <code>gemma-4-e4b-it</code>
            <span class="badge badge-preview">Native Validation</span>
          </div>
          <h3>Gemma 4 E4B IT QAT</h3>
          <p>Multimodal instruction-tuned LLM supporting English, Tamil, and multilingual text alongside vision projector (<code>mtmd</code>) inputs via QAT GGUF quantizations (<code>Q4_K_M</code>, <code>Q8_0</code>).</p>
          <p class="mono" style="font-size:0.8rem">Upstream: unsloth/gemma-4-E4B-it-qat-GGUF<br />Runtime: llama.cpp + mtmd &middot; Route: /v1/chat/completions &middot; License: Gemma Terms</p>
        </article>

        <article class="card">
          <div class="cluster" style="justify-content:space-between">
            <code>embeddinggemma-2</code>
            <span class="badge badge-preview">Native Validation</span>
          </div>
          <h3>EmbeddingGemma 2</h3>
          <p>Compact semantic retrieval model with Matryoshka dimension support (<code>768</code>, <code>512</code>, <code>256</code>, <code>128</code>), query/document task prefixes, and multimodal embedding endpoints.</p>
          <p class="mono" style="font-size:0.8rem">Upstream: unsloth/embeddinggemma-2-GGUF<br />Runtime: llama.cpp + mtmd &middot; Route: /v1/embeddings &middot; License: Gemma Terms</p>
        </article>

        <article class="card">
          <div class="cluster" style="justify-content:space-between">
            <code>pp-ocrv5-6-ncnn</code>
            <span class="badge badge-preview">Native Validation</span>
          </div>
          <h3>PP-OCRv5 &amp; PP-OCRv6 (NCNN)</h3>
          <p>Document detection, orientation classification, and recognition supporting English, Tamil, Telugu, Hindi, and Arabic across selectable speed/accuracy profiles (<code>v5</code>, <code>v6_tiny</code>, <code>v6_small</code>, <code>v6_medium</code>).</p>
          <p class="mono" style="font-size:0.8rem">Upstream: qefro/pp-OCRv5-6-ncnn<br />Runtime: NCNN C++ / ncnn.rust &middot; Route: /v1/ocr &middot; License: Apache-2.0</p>
        </article>

        <article class="card">
          <div class="cluster" style="justify-content:space-between">
            <code>mithi-tiny</code>
            <span class="badge badge-preview">Native Validation</span>
          </div>
          <h3>Mithi Tiny (Tamil &amp; English TTS)</h3>
          <p>Lightweight neural speech synthesis targeting Tamil and Tamil-English code-mixed text with fast CPU synthesis.</p>
          <p class="mono" style="font-size:0.8rem">Upstream: Oomni/mithi-tiny<br />Runtime: ONNX Runtime &middot; Route: /v1/audio/speech</p>
        </article>

        <article class="card">
          <div class="cluster" style="justify-content:space-between">
            <code>supertonic-3</code>
            <span class="badge badge-preview">Native Validation</span>
          </div>
          <h3>Supertonic 3</h3>
          <p>Four-stage ONNX flow-matching TTS pipeline (duration predictor, text encoder, vector estimator, vocoder) supporting voices <code>M1</code>–<code>F5</code> and <code>auto</code> language routing.</p>
          <p class="mono" style="font-size:0.8rem">Upstream: Supertone/supertonic-3<br />Runtime: ONNX Runtime &middot; Route: /v1/audio/speech</p>
        </article>

        <article class="card">
          <div class="cluster" style="justify-content:space-between">
            <code>gemma-4-e2b-it-litert</code>
            <span class="badge badge-dev">In Development</span>
          </div>
          <h3>Mobile Edge Profiles (LiteRT-LM)</h3>
          <p>Opt-in CyberFly Waft edge execution packages (<code>gemma-4-E2B-it-litert-lm</code> and <code>embeddinggemma-2-text-270m</code>) strictly gated on device health, charging, thermal headroom, and RAM policies.</p>
          <p class="mono" style="font-size:0.8rem">Runtime: CyberFly Waft + LiteRT-LM &middot; License: Gemma Terms</p>
        </article>
      </div>
    </section>`,
  });

  // 2. /developers/
  renderPage({
    filePath: "developers/index.html",
    canonicalPath: "/developers/",
    title: "Developer Documentation & API Quickstart — CyberFly",
    description:
      "Authenticate tenant keys, call OpenAI-compatible inference routes, provision isolated MicroVMs, and query P2P GraphQL state on CyberFly nodes.",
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
        <h1>Build with a unified API.</h1>
        <p class="section-lead" style="max-width:66ch">CyberFly exposes clean HTTP/JSON, Server-Sent Events (SSE), GraphQL, and WebSocket endpoints on every gateway node.</p>
      </div>
    </section>

    <section class="section">
      <div class="container stack-lg">
        <div>
          <h2>Authentication &amp; Request Headers</h2>
          <p class="mt-1">Protected routes require a tenant-bound credential via <code>Authorization: Bearer &lt;tenant&gt;:&lt;secret&gt;</code> or <code>X-API-Key: &lt;tenant&gt;:&lt;secret&gt;</code>. Supply optional <code>Idempotency-Key</code> or <code>request_id</code> values to prevent duplicate metering across retries.</p>
        </div>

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
            <pre class="code-pre"><code>curl -sS https://your-gateway/v1/models \
  -H "Authorization: Bearer tenant-a:YOUR_API_SECRET"

curl -sS -X POST https://your-gateway/v1/chat/completions \
  -H "Authorization: Bearer tenant-a:YOUR_API_SECRET" \
  -H "Content-Type: application/json" \
  -d '{"model":"gemma-4-e4b-it","messages":[{"role":"user","content":"Hello"}],"max_tokens":128}'</code></pre>
          </div>
          <div role="tabpanel" id="panel-dev-py" aria-labelledby="tab-dev-py" hidden="until-found">
            <pre class="code-pre"><code>import os, requests

res = requests.post(
    "https://your-gateway/v1/embeddings",
    headers={"Authorization": f"Bearer {os.environ['CYBERFLY_API_KEY']}"},
    json={
        "model": "embeddinggemma-2",
        "mode": "query",
        "dimensions": 512,
        "input": "Decentralized inference node discovery"
    },
    timeout=30,
)
print(res.json())</code></pre>
          </div>
          <div role="tabpanel" id="panel-dev-js" aria-labelledby="tab-dev-js" hidden="until-found">
            <pre class="code-pre"><code>const response = await fetch("https://your-gateway/v1/chat/completions", {
  method: "POST",
  headers: {
    "Authorization": \`Bearer \${process.env.CYBERFLY_API_KEY}\`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    model: "gemma-4-e4b-it",
    messages: [{ role: "user", content: "Summarize P2P blob verification." }],
    max_tokens: 200,
  }),
});
const data = await response.json();</code></pre>
          </div>
          <div role="tabpanel" id="panel-dev-rust" aria-labelledby="tab-dev-rust" hidden="until-found">
            <pre class="code-pre"><code>let client = reqwest::Client::new();
let resp = client
    .post("https://your-gateway/v1/audio/speech")
    .bearer_auth(std::env::var("CYBERFLY_API_KEY")?)
    .json(&amp;serde_json::json!({
        "model": "supertonic-3",
        "voice": "M1",
        "language": "auto",
        "input": "CyberFly decentralized audio test.",
        "response_format": "wav"
    }))
    .send()
    .await?;</code></pre>
          </div>
        </div>

        <div class="table-wrap">
          <table class="spec-table">
            <thead><tr><th>Method &amp; Route</th><th>Subsystem</th><th>Purpose</th></tr></thead>
            <tbody>
              <tr><td><code>GET /health</code>, <code>GET /ready</code></td><td>Node Control</td><td>Liveness and readiness probes</td></tr>
              <tr><td><code>GET /v1/models</code></td><td>AI Discovery</td><td>List models hosted locally or across connected peers</td></tr>
              <tr><td><code>POST /v1/chat/completions</code></td><td>LLM / Vision</td><td>Streaming (SSE) or synchronous chat completions</td></tr>
              <tr><td><code>POST /v1/embeddings</code>, <code>/v1/embeddings/multimodal</code></td><td>Embeddings</td><td>Matryoshka text and multimodal vectors</td></tr>
              <tr><td><code>POST /v1/ocr</code></td><td>Vision / PDF</td><td>Multilingual document OCR with bounding boxes</td></tr>
              <tr><td><code>POST /v1/audio/speech</code></td><td>Speech</td><td>WAV / PCM16 / PCM-F32 speech synthesis</td></tr>
              <tr><td><code>POST /v1/requests/{id}/cancel</code></td><td>Scheduler</td><td>Propagate cancellation to active worker</td></tr>
              <tr><td><code>GET|POST /v1/compute/instances</code></td><td>Compute</td><td>List or lease Firecracker KVM MicroVMs</td></tr>
              <tr><td><code>POST /blobs/upload</code>, <code>GET /blobs/{hash}</code></td><td>Storage</td><td>Upload/fetch Iroh Blobs by BLAKE3 hash</td></tr>
              <tr><td><code>POST /graphql</code>, <code>GET /ws</code></td><td>CRDT Storage</td><td>Signed key-value writes, queries, and event filters</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>`,
  });

  // 3. /playground/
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
    extraScripts: ['<script src="/js/playground.js" defer></script>'],
    mainHtml: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>Playground</span></nav>
        <div class="cluster">
          <span id="pg-conn-status" class="badge badge-preview">Preview Mode (Backend Disconnected)</span>
        </div>
        <h1 class="mt-2">Interactive API Playground</h1>
        <p id="pg-conn-detail" class="section-lead" style="max-width:68ch">Enter a CyberFly gateway base URL (for example <code>http://127.0.0.1:8080</code>) to execute real API requests. When disconnected, submissions inspect prepared payloads locally without fabricating AI responses.</p>
      </div>
    </section>

    <section class="section" data-playground>
      <div class="container stack-lg">
        <div class="card-elevated grid-3">
          <div>
            <label class="field-label" for="pg-endpoint">Gateway Base URL</label>
            <input class="input" id="pg-endpoint" type="url" placeholder="http://127.0.0.1:8080" />
          </div>
          <div>
            <label class="field-label" for="pg-apikey">Tenant API Key (Optional)</label>
            <input class="input" id="pg-apikey" type="password" placeholder="tenant-a:secret" autocomplete="off" />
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
                    <option value="gemma-4-e4b-it">gemma-4-e4b-it</option>
                    <option value="gemma-4-e2b-it-litert">gemma-4-e2b-it-litert</option>
                  </select>
                </div>
                <div>
                  <label class="field-label" for="pg-chat-max-tokens">Max Tokens (1–8192)</label>
                  <input class="input" id="pg-chat-max-tokens" type="number" min="1" max="8192" value="256" />
                </div>
                <div>
                  <label class="field-label" for="pg-chat-prompt">User Prompt</label>
                  <textarea class="textarea" id="pg-chat-prompt">Explain how Iroh Blobs verify model weights across CyberFly peers.</textarea>
                </div>
                <button type="submit" class="btn btn-primary">Run Chat Request</button>
              </div>
              <div>
                <div class="field-label">Response / Prepared Payload</div>
                <pre id="pg-chat-output" class="code-pre" style="min-height:260px;border-radius:8px;border:1px solid var(--border-subtle)">Submit to inspect the exact payload or execute against your gateway.</pre>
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
                  <label class="field-label" for="pg-emb-input">Input Text (English, Tamil, or Code-Mixed)</label>
                  <textarea class="textarea" id="pg-emb-input">Distributed vector retrieval over peer-to-peer nodes</textarea>
                </div>
                <button type="submit" class="btn btn-primary">Generate Embedding</button>
              </div>
              <div>
                <div class="field-label">Response / Prepared Payload</div>
                <pre id="pg-emb-output" class="code-pre" style="min-height:260px;border-radius:8px;border:1px solid var(--border-subtle)">Submit to inspect payload or execute POST /v1/embeddings.</pre>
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
                <canvas id="pg-ocr-canvas" style="border:1px solid var(--border-subtle);border-radius:8px;max-height:220px;background:var(--bg-code)"></canvas>
                <pre id="pg-ocr-output" class="code-pre" style="min-height:180px;border-radius:8px;border:1px solid var(--border-subtle)">Select an image/PDF and run OCR to render bounding boxes and JSON regions.</pre>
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
                  <textarea class="textarea" id="pg-tts-input">Welcome to CyberFly open decentralized cloud infrastructure.</textarea>
                </div>
                <button type="submit" class="btn btn-primary">Synthesize Speech</button>
              </div>
              <div class="stack-md">
                <div class="field-label">Audio Output &amp; Status</div>
                <pre id="pg-tts-output" class="code-pre" style="min-height:160px;border-radius:8px;border:1px solid var(--border-subtle)">Submit to inspect payload or stream WAV audio from POST /v1/audio/speech.</pre>
                <audio id="pg-tts-audio" controls hidden style="width:100%"></audio>
                <a id="pg-tts-download" class="btn btn-secondary btn-sm" download="cyberfly-speech.wav" hidden>Download WAV</a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>`,
  });

  // 4. /nodes/
  renderPage({
    filePath: "nodes/index.html",
    canonicalPath: "/nodes/",
    title: "Run a CyberFly Node — Operator Guide",
    description:
      "Deploy storage-only, LLM/embedding inference, NCNN OCR & ONNX TTS, or Linux KVM Firecracker compute nodes on CyberFly.",
    jsonLd: [
      breadcrumbLd([
        ["Home", "/"],
        ["Run a Node", "/nodes/"],
      ]),
    ],
    mainHtml: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>Run a Node</span></nav>
        <h1>Run a CyberFly Node</h1>
        <p class="section-lead" style="max-width:66ch">Operators choose the exact role their machine supports using modular TOML deployment profiles and build feature flags.</p>
      </div>
    </section>

    <section class="section">
      <div class="container stack-lg">
        <div class="table-wrap">
          <table class="spec-table">
            <thead><tr><th>Role Profile</th><th>Capabilities Enabled</th><th>Typical Hardware</th></tr></thead>
            <tbody>
              <tr><td><code>storage-only</code></td><td>Iroh P2P Blobs, CRDT streams, GraphQL/WS</td><td>Raspberry Pi / VPS (2+ GB RAM)</td></tr>
              <tr><td><code>gateway-scheduler</code></td><td>HTTP <code>/v1/*</code> API, peer scheduling, metering</td><td>Multi-core Linux gateway</td></tr>
              <tr><td><code>llm-worker</code></td><td>Gemma 4 E4B + EmbeddingGemma 2 (<code>llama.cpp</code>)</td><td>16–64 GB RAM x86_64 server</td></tr>
              <tr><td><code>ocr-tts-worker</code></td><td>PP-OCRv5/v6 (NCNN) + Mithi Tiny / Supertonic 3</td><td>CPU server (8+ GB RAM)</td></tr>
              <tr><td><code>firecracker-worker</code></td><td>Linux KVM MicroVMs + Jailer</td><td>Bare-metal Linux w/ <code>/dev/kvm</code></td></tr>
              <tr><td><code>hybrid-node</code></td><td>Combined gateway + worker roles</td><td>Dedicated multi-purpose host</td></tr>
            </tbody>
          </table>
        </div>

        <div class="code-window" data-tabs>
          <div class="tab-bar">
            <div role="tablist" aria-label="Node Setup Commands">
              <button role="tab" type="button" id="tab-node-storage" aria-selected="true" aria-controls="panel-node-storage" tabindex="0">Storage Node</button>
              <button role="tab" type="button" id="tab-node-native" aria-selected="false" aria-controls="panel-node-native" tabindex="-1">Native AI + Compute</button>
            </div>
            <button type="button" class="copy-btn" data-copy-code>Copy</button>
          </div>
          <div role="tabpanel" id="panel-node-storage" aria-labelledby="tab-node-storage">
            <pre class="code-pre"><code>git clone https://github.com/cyberfly-io/cyberfly-rust-node.git
cd cyberfly-rust-node
cargo build --release
./target/release/cyberfly-rust-node --role storage</code></pre>
          </div>
          <div role="tabpanel" id="panel-node-native" aria-labelledby="tab-node-native" hidden="until-found">
            <pre class="code-pre"><code># Build native C++ backends (llama.cpp, NCNN, ONNX Runtime, Firecracker)
./scripts/build-linux-native.sh --release
./target/release/cyberfly-rust-node --config deploy/profiles/full-ai-worker.toml</code></pre>
          </div>
        </div>
      </div>
    </section>`,
  });

  // 5. /network/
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
    extraScripts: ['<script src="/js/network.js" defer></script>'],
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
            <input class="input" id="net-endpoint" type="url" placeholder="https://your-gateway-or-localhost:8080" />
          </div>
          <div style="display:flex;align-items:flex-end">
            <button type="button" id="net-refresh-btn" class="btn btn-primary" style="width:100%">Query Live Telemetry</button>
          </div>
        </div>

        <div id="net-state-banner" class="callout">Data unavailable — no live CyberFly gateway is connected.</div>

        <div class="grid-4">
          <div class="card"><span class="field-label">Gateway Health</span><strong id="net-val-health" style="font-size:1.2rem">Data unavailable</strong></div>
          <div class="card"><span class="field-label">Discovered Peers</span><strong id="net-val-nodes" style="font-size:1.2rem">Data unavailable</strong></div>
          <div class="card"><span class="field-label">Capacity Slots</span><strong id="net-val-capacity" style="font-size:1.2rem">Data unavailable</strong></div>
          <div class="card"><span class="field-label">Advertised Models</span><strong id="net-val-models" style="font-size:1.2rem">Data unavailable</strong></div>
        </div>

        <div class="table-wrap">
          <table class="spec-table">
            <thead><tr><th>Peer / Node ID</th><th>Role</th><th>Capabilities</th><th>Status</th><th>Last Seen</th></tr></thead>
            <tbody id="net-nodes-tbody">
              <tr><td colspan="5" class="text-secondary">Data unavailable — connect a gateway above to inspect peers.</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>`,
  });

  // 6. /status/
  renderPage({
    filePath: "status/index.html",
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
        <p class="section-lead" style="max-width:66ch">Current engineering maturity by subsystem. For live cluster health telemetry, connect a gateway on the <a href="/network/">Network Explorer</a>.</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="table-wrap">
          <table class="spec-table">
            <thead><tr><th>Subsystem</th><th>Scope</th><th>Status</th></tr></thead>
            <tbody>
              <tr><td>Iroh QUIC + Sled + CRDT Storage</td><td>Blobs, GraphQL, WebSocket streams</td><td><span class="badge badge-available">Available</span></td></tr>
              <tr><td>HTTP /v1/* Control Plane &amp; Auth</td><td>Tenant scoping, idempotency, rate limits</td><td><span class="badge badge-available">Available</span></td></tr>
              <tr><td>Native LLM &amp; Embedding Worker</td><td><code>llama.cpp</code> + <code>mtmd</code> (Gemma 4 E4B, EmbeddingGemma 2)</td><td><span class="badge badge-preview">Linux Native Validation</span></td></tr>
              <tr><td>Native NCNN Document OCR</td><td>PP-OCRv5/v6 + sandboxed PDFs</td><td><span class="badge badge-preview">Linux Native Validation</span></td></tr>
              <tr><td>Native ONNX Speech Synthesis</td><td>Mithi Tiny + Supertonic 3</td><td><span class="badge badge-preview">Linux Native Validation</span></td></tr>
              <tr><td>Firecracker MicroVMs</td><td>Linux KVM + Jailer + image SHA-256 catalog</td><td><span class="badge badge-preview">Linux KVM Host Required</span></td></tr>
              <tr><td>CyberFly Waft Edge (LiteRT-LM)</td><td>Opt-in policy-gated Android &amp; iOS execution</td><td><span class="badge badge-dev">In Development</span></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>`,
  });

  // 7. /hardware/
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
          <p class="mono" style="font-size:0.8rem">2+ Cores &middot; 2–4 GB RAM &middot; 32+ GB SSD</p>
        </article>
        <article class="card">
          <h3>AI Inference Workers</h3>
          <p>Linux dedicated servers running quantized GGUF LLMs, dense embeddings, NCNN OCR, and ONNX TTS concurrently.</p>
          <p class="mono" style="font-size:0.8rem">6+ Cores / 12+ Threads &middot; 32–64 GB RAM &middot; NVMe SSD</p>
        </article>
        <article class="card">
          <h3>MicroVM Compute Hosts</h3>
          <p>Bare-metal Linux hosts exposing <code>/dev/kvm</code> with verified Firecracker + Jailer binaries and NVMe RAID storage.</p>
          <p class="mono" style="font-size:0.8rem">Hardware Virtualization (AMD-V / VT-x) &middot; /dev/kvm &middot; Unprivileged Jailer</p>
        </article>
      </div>
    </section>`,
  });

  // 8. /pricing/
  renderPage({
    filePath: "pricing/index.html",
    canonicalPath: "/pricing/",
    title: "Pricing — CyberFly",
    description:
      "CyberFly network pricing model, metering architecture, and upcoming benchmark-calibrated compute and AI inference schedules.",
    jsonLd: [
      breadcrumbLd([
        ["Home", "/"],
        ["Pricing", "/pricing/"],
      ]),
    ],
    mainHtml: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>Pricing</span></nav>
        <span class="badge badge-planned">Pending Network Benchmarks</span>
        <h1 class="mt-2">Transparent, Usage-Signed Pricing</h1>
        <p class="section-lead" style="max-width:66ch">Pricing will be announced following network benchmarking.</p>
      </div>
    </section>

    <section class="section">
      <div class="container grid-2">
        <article class="card">
          <h3>Built-In Cryptographic Metering</h3>
          <p>Every gateway and worker records deterministic tenant usage counters (tokens, pages, audio seconds, MicroVM lease duration) keyed atomically by <code>(tenant_id, request_id)</code>.</p>
        </article>
        <article class="card">
          <h3>Self-Hosted Open Source</h3>
          <p>Run private gateways, storage clusters, and local AI workers directly on your own hardware using open-source binaries at zero platform license fee.</p>
        </article>
      </div>
    </section>`,
  });
}
