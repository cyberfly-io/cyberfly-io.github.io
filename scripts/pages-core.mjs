import { renderPage } from "./render-site.mjs";

const orgLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "CyberFly",
  url: "https://cyberfly.io/",
  logo: "https://cyberfly.io/assets/images/icons/cyberfly-logo-updated.png",
  sameAs: [
    "https://github.com/cyberfly-io",
    "https://t.me/cyberfly_io",
    "https://x.com/cyberfly_io",
  ],
};

const siteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "CyberFly",
  url: "https://cyberfly.io/",
  description:
    "Open-source decentralized cloud infrastructure for distributed AI inference, isolated compute, peer-to-peer storage, and edge workloads.",
};

const appLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "CyberFly Rust Node",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Linux, Android",
  url: "https://github.com/cyberfly-io/cyberfly-rust-node",
  description:
    "Decentralized infrastructure node providing Iroh P2P storage, signed CRDT data streams, local & distributed AI inference, and KVM Firecracker microVM leases.",
};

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

export function buildCorePages() {
  // 1. Homepage (index.html)
  renderPage({
    filePath: "index.html",
    canonicalPath: "/",
    title: "CyberFly — Decentralized AI Inference, Compute & Storage",
    description:
      "Intelligence without centralized infrastructure. Build with distributed AI inference, hardware-isolated compute, peer-to-peer storage, and opt-in edge nodes.",
    jsonLd: [orgLd, siteLd, appLd],
    extraScripts: [
      '<script src="/js/topology.js" defer></script>',
      '<script src="https://cdn.qefro.com/widget.js" data-token="wgt_3705c53b-7df9-4fe8-8029-2a3be7148e68" data-workspace="e871dc83-edbf-498f-b604-4f106e8b3977" data-color="#65E4CB" defer></script>',
    ],
    mainHtml: `
    <!-- 1. Hero Section -->
    <section id="home" class="hero">
      <div class="container grid-sidebar">
        <div>
          <div class="section-eyebrow">
            <span class="badge badge-available">Open-Source Infrastructure</span>
            <span>Rust + Iroh QUIC + Firecracker</span>
          </div>
          <h1 class="hero-title">Intelligence without centralized infrastructure.</h1>
          <p class="hero-lead">
            Build with AI, compute and storage powered by a distributed network of independent devices and servers.
          </p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="/developers/">Start Building</a>
            <a class="btn btn-secondary" href="/nodes/">Run a Node</a>
            <a class="btn btn-ghost" href="/models/">Explore Models</a>
          </div>
          <div class="hero-meta">
            <span class="hero-meta-item"><strong>HTTP + QUIC</strong> OpenAI-style &amp; P2P RPC</span>
            <span class="hero-meta-item"><strong>Iroh Blobs</strong> Content-addressed weights</span>
            <span class="hero-meta-item"><strong>KVM MicroVMs</strong> Tenant-isolated workloads</span>
          </div>
        </div>

        <div class="topology-frame">
          <div class="topology-bar">
            <span>cyberfly-control-plane // /cyberfly/inference/1</span>
            <span class="badge badge-preview">Logical Mesh</span>
          </div>
          <div class="topology-canvas-wrap">
            <canvas data-topology-canvas aria-label="Architectural topology schematic connecting gateway scheduler, LLM worker, OCR/TTS worker, Firecracker microVM, Iroh blob storage, and mobile edge"></canvas>
          </div>
          <div class="topology-caption">
            <span>Architectural topology schematic — not live geographic telemetry</span>
            <a href="/network/">Inspect live nodes &rarr;</a>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. Capabilities Section -->
    <section id="features" class="section section-alt">
      <div id="capabilities" class="container">
        <div class="section-header">
          <div class="section-eyebrow">Core Capabilities</div>
          <h2>Four coordinated infrastructure layers on one peer-to-peer fabric.</h2>
          <p class="section-lead">Deploy an individual role or compose storage, native AI runtimes, and isolated execution on dedicated Linux servers or edge hardware.</p>
        </div>

        <div class="grid-4">
          <article class="card">
            <div class="cluster" style="justify-content:space-between">
              <div class="card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/><circle cx="12" cy="12" r="3"/></svg>
              </div>
              <span class="badge badge-preview">Developer Preview</span>
            </div>
            <h3>AI Inference</h3>
            <p>Distributed chat, embeddings, multilingual OCR, and speech synthesis powered by native <code>llama.cpp</code>, NCNN, and ONNX Runtime backends.</p>
            <div class="card-footer">
              <span class="mono" style="font-size:0.78rem;color:var(--text-muted)">/v1/chat, /ocr, /speech</span>
              <a href="/ai/">Explore &rarr;</a>
            </div>
          </article>

          <article class="card">
            <div class="cluster" style="justify-content:space-between">
              <div class="card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9 9h6v6H9zM9 1v3m6-3v3M9 20v3m6-3v3M1 9h3m-3 6h3m17-6h3m-3 6h3"/></svg>
              </div>
              <span class="badge badge-preview">Developer Preview</span>
            </div>
            <h3>Isolated Compute</h3>
            <p>Hardware-virtualized Firecracker MicroVMs over P2P leases with approved SHA-256 kernel and rootfs images, memory/CPU caps, and fail-closed Jailer isolation.</p>
            <div class="card-footer">
              <span class="mono" style="font-size:0.78rem;color:var(--text-muted)">/v1/compute/instances</span>
              <a href="/compute/">Explore &rarr;</a>
            </div>
          </article>

          <article class="card">
            <div class="cluster" style="justify-content:space-between">
              <div class="card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5M4 11v8c0 1.66 3.58 3 8 3s8-1.34 8-3v-8"/></svg>
              </div>
              <span class="badge badge-available">Available</span>
            </div>
            <h3>P2P Storage</h3>
            <p>Content-addressed Iroh Blobs for verifiable model weights and assets, paired with signed Ed25519 CRDT streams, GraphQL queries, and local Sled persistence.</p>
            <div class="card-footer">
              <span class="mono" style="font-size:0.78rem;color:var(--text-muted)">/blobs, /graphql</span>
              <a href="/storage/">Explore &rarr;</a>
            </div>
          </article>

          <article class="card">
            <div class="cluster" style="justify-content:space-between">
              <div class="card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg>
              </div>
              <span class="badge badge-dev">In Development</span>
            </div>
            <h3>Mobile &amp; Edge</h3>
            <p>Policy-gated CyberFly Waft mobile nodes (Android &amp; iOS) with opt-in LiteRT-LM on-device models, battery and thermal safeguards, and signed IoT device telemetry.</p>
            <div class="card-footer">
              <span class="mono" style="font-size:0.78rem;color:var(--text-muted)">LiteRT-LM + Discovery v2</span>
              <a href="/edge/">Explore &rarr;</a>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- 3. Architecture Pipeline Section -->
    <section class="section section-grid">
      <div class="container">
        <div class="section-header">
          <div class="section-eyebrow">Architecture Pipeline</div>
          <h2>From REST or GraphQL request to verified node execution.</h2>
          <p class="section-lead">CyberFly separates developer-facing HTTP interfaces from QUIC peer scheduling, native execution isolation, and cryptographic metering.</p>
        </div>

        <div class="arch-flow">
          <div class="arch-layer">
            <div class="arch-layer-num">01 / APPLICATION APIS</div>
            <h3>Unified HTTP &amp; Streams</h3>
            <p style="font-size:0.9rem">OpenAI-compatible JSON + SSE routes under <code>/v1/*</code>, tenant-scoped Bearer keys, idempotent request IDs, and <code>/graphql</code> + WebSocket subscriptions.</p>
          </div>
          <div class="arch-layer">
            <div class="arch-layer-num">02 / CONTROL PLANE</div>
            <h3>Iroh QUIC Mesh</h3>
            <p style="font-size:0.9rem">Signed capability advertisements, resource leases, pre-response failover routing, anti-replay sequence counters, and cooperative cancellation.</p>
          </div>
          <div class="arch-layer">
            <div class="arch-layer-num">03 / NATIVE RUNTIMES</div>
            <h3>Verified Execution</h3>
            <p style="font-size:0.9rem">Pinned <code>llama.cpp</code> + <code>mtmd</code>, NCNN OCR pipeline, ONNX Runtime TTS, Firecracker KVM MicroVMs, and BLAKE3 Iroh Blobs.</p>
          </div>
          <div class="arch-layer">
            <div class="arch-layer-num">04 / OPERATOR FLEET</div>
            <h3>Independent Hardware</h3>
            <p style="font-size:0.9rem">Role-configured Linux servers, ARM single-board computers, and opt-in mobile edge devices returning signed usage receipts.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. Supported AI Models Section -->
    <section id="models" class="section section-alt">
      <div class="container">
        <div class="section-header">
          <div class="section-eyebrow">Model Matrix</div>
          <h2>Curated open-weight models across text, vision, documents, and speech.</h2>
          <p class="section-lead">Each model is pinned to an upstream repository and served through reproducible quantization profiles.</p>
        </div>

        <div class="table-wrap">
          <table class="spec-table">
            <thead>
              <tr>
                <th>Model ID</th>
                <th>Capability</th>
                <th>Upstream Source</th>
                <th>Runtime</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>gemma-4-e4b-it</code></td>
                <td>Instruction chat, reasoning &amp; vision</td>
                <td><code>unsloth/gemma-4-E4B-it-qat-GGUF</code></td>
                <td><code>llama.cpp</code> + <code>mtmd</code></td>
                <td><span class="badge badge-preview">Native Validation</span></td>
              </tr>
              <tr>
                <td><code>embeddinggemma-2</code></td>
                <td>Dense &amp; Matryoshka retrieval embeddings (128–768d)</td>
                <td><code>unsloth/embeddinggemma-2-GGUF</code></td>
                <td><code>llama.cpp</code> + <code>mtmd</code></td>
                <td><span class="badge badge-preview">Native Validation</span></td>
              </tr>
              <tr>
                <td><code>pp-ocrv5-6-ncnn</code></td>
                <td>Multilingual OCR (Tamil, Telugu, Hindi, Arabic, English + PDF)</td>
                <td><code>qefro/pp-OCRv5-6-ncnn</code></td>
                <td>NCNN C++ / Rust FFI</td>
                <td><span class="badge badge-preview">Native Validation</span></td>
              </tr>
              <tr>
                <td><code>mithi-tiny</code></td>
                <td>Tamil + English code-mixed speech synthesis</td>
                <td><code>Oomni/mithi-tiny</code></td>
                <td>ONNX Runtime</td>
                <td><span class="badge badge-preview">Native Validation</span></td>
              </tr>
              <tr>
                <td><code>supertonic-3</code></td>
                <td>Multilingual fast speech synthesis (<code>M1</code>–<code>F5</code>, auto lang)</td>
                <td><code>Supertone/supertonic-3</code></td>
                <td>ONNX Runtime</td>
                <td><span class="badge badge-preview">Native Validation</span></td>
              </tr>
              <tr>
                <td><code>gemma-4-e2b-it-litert</code></td>
                <td>Opt-in mobile edge chat &amp; mobile embeddings</td>
                <td><code>LiteRT-LM</code> (Edge profile)</td>
                <td>CyberFly Waft (Rust Edge)</td>
                <td><span class="badge badge-dev">In Development</span></td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="mt-3 cluster">
          <a class="btn btn-secondary" href="/models/">View Full Model Catalog</a>
          <a class="btn btn-ghost" href="/playground/">Open Interactive Playground</a>
        </div>
      </div>
    </section>

    <!-- 5. Developer Quickstart Section -->
    <section id="developers" class="section">
      <div class="container">
        <div class="section-header">
          <div class="section-eyebrow">Developer Experience</div>
          <h2>Build with a unified API.</h2>
          <p class="section-lead">Interact with local gateways or remote peers using familiar HTTP endpoints with tenant-scoped Bearer authentication.</p>
        </div>

        <div class="code-window" data-tabs>
          <div class="tab-bar">
            <div role="tablist" aria-label="API Quickstart Examples">
              <button role="tab" type="button" id="tab-qs-chat" aria-selected="true" aria-controls="panel-qs-chat" tabindex="0">Chat</button>
              <button role="tab" type="button" id="tab-qs-emb" aria-selected="false" aria-controls="panel-qs-emb" tabindex="-1">Embeddings</button>
              <button role="tab" type="button" id="tab-qs-ocr" aria-selected="false" aria-controls="panel-qs-ocr" tabindex="-1">OCR</button>
              <button role="tab" type="button" id="tab-qs-tts" aria-selected="false" aria-controls="panel-qs-tts" tabindex="-1">TTS</button>
              <button role="tab" type="button" id="tab-qs-vm" aria-selected="false" aria-controls="panel-qs-vm" tabindex="-1">Compute VM</button>
              <button role="tab" type="button" id="tab-qs-blob" aria-selected="false" aria-controls="panel-qs-blob" tabindex="-1">Blobs</button>
            </div>
            <button type="button" class="copy-btn" data-copy-code>Copy</button>
          </div>

          <div role="tabpanel" id="panel-qs-chat" aria-labelledby="tab-qs-chat">
            <pre class="code-pre"><code>curl -X POST https://your-gateway/v1/chat/completions \
  -H "Authorization: Bearer tenant-a:YOUR_API_SECRET" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gemma-4-e4b-it",
    "messages": [{"role": "user", "content": "Explain QUIC peer discovery concisely."}],
    "max_tokens": 256,
    "stream": true
  }'</code></pre>
          </div>
          <div role="tabpanel" id="panel-qs-emb" aria-labelledby="tab-qs-emb" hidden="until-found">
            <pre class="code-pre"><code>curl -X POST https://your-gateway/v1/embeddings \
  -H "Authorization: Bearer tenant-a:YOUR_API_SECRET" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "embeddinggemma-2",
    "mode": "document",
    "dimensions": 512,
    "input": ["Decentralized inference over Iroh QUIC", "Isolated Firecracker microVMs"]
  }'</code></pre>
          </div>
          <div role="tabpanel" id="panel-qs-ocr" aria-labelledby="tab-qs-ocr" hidden="until-found">
            <pre class="code-pre"><code>curl -X POST https://your-gateway/v1/ocr \
  -H "Authorization: Bearer tenant-a:YOUR_API_SECRET" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "pp-ocrv5-6-ncnn",
    "profile": "v6_small",
    "language": "ta",
    "mime_type": "image/png",
    "data_base64": "&lt;BASE64_IMAGE_OR_PDF&gt;"
  }'</code></pre>
          </div>
          <div role="tabpanel" id="panel-qs-tts" aria-labelledby="tab-qs-tts" hidden="until-found">
            <pre class="code-pre"><code>curl -X POST https://your-gateway/v1/audio/speech \
  -H "Authorization: Bearer tenant-a:YOUR_API_SECRET" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "supertonic-3",
    "voice": "M1",
    "language": "auto",
    "response_format": "wav",
    "input": "Welcome to open distributed infrastructure."
  }' --output speech.wav</code></pre>
          </div>
          <div role="tabpanel" id="panel-qs-vm" aria-labelledby="tab-qs-vm" hidden="until-found">
            <pre class="code-pre"><code>curl -X POST https://your-gateway/v1/compute/instances \
  -H "Authorization: Bearer tenant-a:YOUR_API_SECRET" \
  -H "Content-Type: application/json" \
  -d '{
    "vcpu_count": 2,
    "mem_size_mib": 1024,
    "disk_quota_mib": 2048,
    "lease_duration_secs": 900,
    "kernel_id": "linux-6.1-x86_64",
    "rootfs_id": "alpine-worker-v1",
    "allow_outbound_network": false
  }'</code></pre>
          </div>
          <div role="tabpanel" id="panel-qs-blob" aria-labelledby="tab-qs-blob" hidden="until-found">
            <pre class="code-pre"><code># Upload content-addressed blob and retrieve by BLAKE3 hash
curl -X POST https://your-gateway/blobs/upload --data-binary @dataset.bin
curl https://your-gateway/blobs/&lt;BLAKE3_HASH&gt; --output dataset.bin</code></pre>
          </div>
        </div>

        <div class="mt-3 cluster">
          <a class="btn btn-primary" href="/developers/">Read Developer Guide</a>
          <a class="btn btn-secondary" href="/playground/">Try Interactive Playground</a>
        </div>
      </div>
    </section>

    <!-- 6 & 7. Compute & Storage Deep-Dive Highlights -->
    <section class="section section-alt">
      <div class="container grid-2">
        <article class="card">
          <div class="section-eyebrow">6 / Hardware Virtualization</div>
          <h3>Hardware-Isolated MicroVMs without container escape risk.</h3>
          <p>Compute hosts run approved Firecracker + Jailer workloads on Linux KVM. Operators declare an explicit image catalog hashed by SHA-256 and enforce vCPU, memory, disk quota, lease timeout, and outbound network policies.</p>
          <ul style="color:var(--text-secondary);padding-left:1.15rem">
            <li>Fail-closed Jailer enforcement on compute workers</li>
            <li>Remote provisioning over <code>/cyberfly/compute/1</code> QUIC RPC</li>
            <li>No raw host filesystem paths accepted from tenant requests</li>
          </ul>
          <div class="card-footer">
            <span class="badge badge-preview">Linux KVM Host Required</span>
            <a href="/compute/">Compute Architecture &rarr;</a>
          </div>
        </article>

        <article class="card">
          <div class="section-eyebrow">7 / Verifiable Storage</div>
          <h3>Content-addressed Iroh Blobs &amp; signed CRDT streams.</h3>
          <p>Share model checkpoints, datasets, and application artifacts across peers with cryptographic verification. Sled provides fast embedded persistence while signed CRDT streams synchronize lightweight state.</p>
          <ul style="color:var(--text-secondary);padding-left:1.15rem">
            <li>Incremental P2P distribution via BLAKE3-verified chunks</li>
            <li>GraphQL store, StoreMany, Query &amp; WebSocket real-time filters</li>
            <li>Storage-only node profile with zero AI dependency footprint</li>
          </ul>
          <div class="card-footer">
            <span class="badge badge-available">Production Baseline</span>
            <a href="/storage/">Storage Layer Details &rarr;</a>
          </div>
        </article>
      </div>
    </section>

    <!-- 8 & 9. Node Operator Overview + Network Transparency -->
    <section id="nodes" class="section">
      <div id="network" class="container grid-2">
        <div class="stack-md">
          <div class="section-eyebrow">8 / Infrastructure Providers</div>
          <h2>Operate the role your hardware supports.</h2>
          <p>Run lightweight storage-only nodes on single-board computers or enable <code>llama.cpp</code>, NCNN, ONNX Runtime, and Firecracker KVM roles on dedicated Linux servers.</p>
          <div class="cluster">
            <a class="btn btn-primary" href="/nodes/">Node Operator Guide</a>
            <a class="btn btn-secondary" href="/hardware/">Hardware Profiles</a>
          </div>
        </div>

        <div class="card-elevated stack-md">
          <div class="section-eyebrow">9 / Network Transparency</div>
          <h3>Real gateway telemetry — zero synthetic metrics.</h3>
          <p>CyberFly does not publish fabricated peer counts, artificial TPS claims, or synthetic uptime banners on this website. Inspect health, active slots, and model availability directly from your own gateway or test cluster.</p>
          <div class="cluster">
            <a class="btn btn-secondary btn-sm" href="/network/">Open Network Explorer</a>
            <a class="btn btn-ghost btn-sm" href="/status/">Component Matrix</a>
          </div>
        </div>
      </div>
    </section>

    <!-- 10 & 11. Roadmap + Preserved Ecosystem & CFLY Token -->
    <section id="roadmap" class="section section-alt">
      <div class="container">
        <div class="section-header">
          <div class="section-eyebrow">10 / Delivery Trajectory</div>
          <h2>Engineering Roadmap</h2>
        </div>

        <div class="grid-3">
          <div class="card">
            <span class="badge badge-available">Completed</span>
            <h3>Control Plane &amp; Hardening</h3>
            <p>Iroh QUIC mesh, P2P blob distribution, GraphQL &amp; CRDT storage, OpenAI-compatible HTTP routes, SSRF/image-bomb/PDF sandboxing, and idempotent metering.</p>
          </div>
          <div class="card">
            <span class="badge badge-dev">In Progress</span>
            <h3>Native Linux Acceptance</h3>
            <p>Native <code>llama.cpp</code>, NCNN OCR, ONNX TTS, KVM Firecracker multi-VM benchmarks on Linux hardware, plus opt-in LiteRT-LM mobile workers.</p>
          </div>
          <div class="card">
            <span class="badge badge-planned">Planned</span>
            <h3>Public Settlement &amp; Billing</h3>
            <p>Usage pricing publication after benchmark calibration, automated provider settlement with CFLY token incentives, and expanded region discovery.</p>
          </div>
        </div>
        <div class="mt-3">
          <a class="btn btn-ghost" href="/roadmap/">View Full Roadmap &rarr;</a>
        </div>
      </div>
    </section>

    <section id="token" class="section">
      <div id="tokenomics" class="container grid-sidebar">
        <div class="stack-md">
          <div class="section-eyebrow">11 / Network Economy</div>
          <h2>CFLY Ecosystem &amp; Kadena Integration</h2>
          <p>While CyberFly prioritizes open infrastructure utility, the existing <code>free.cyberfly_token</code> asset on Kadena <code>mainnet01</code> (100,000,000 fixed supply) underpins node incentives and web wallet tooling.</p>
          <div class="cluster">
            <a class="btn btn-secondary" href="/token/">Tokenomics Breakdown</a>
            <a class="btn btn-ghost" href="/balance.html">Check Balance</a>
            <a class="btn btn-ghost" href="/wallet/">Web Wallet</a>
          </div>
        </div>

        <div class="card-elevated stack-sm">
          <div class="mono" style="font-size:0.8rem;color:var(--accent)">free.cyberfly_token (Kadena mainnet01)</div>
          <p style="font-size:0.9rem">Fixed supply: <strong>100,000,000 CFLY</strong> — Node Reward 40% &middot; Liquidity 20% &middot; Team 14% &middot; Platform Dev 10% &middot; Initial Burn 10% &middot; Marketing 5% &middot; Airdrop 1%.</p>
        </div>
      </div>
    </section>

    <!-- 12 & 13. Documentation, Community & Final CTA -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header center">
          <div class="section-eyebrow">One network. Infinite possibilities.</div>
          <h2>Build on open distributed infrastructure.</h2>
          <p class="section-lead">Explore the API specification, test workloads in the browser playground, or inspect the Rust node source code on GitHub.</p>
          <div class="cluster mt-3" style="justify-content:center">
            <a class="btn btn-primary" href="/developers/">Read API Docs</a>
            <a class="btn btn-secondary" href="/playground/">Open Playground</a>
            <a class="btn btn-ghost" href="https://github.com/cyberfly-io/cyberfly-rust-node" rel="noopener">GitHub Source</a>
          </div>
        </div>
      </div>
    </section>`,
  });

  // 2. /ai/
  renderPage({
    filePath: "ai/index.html",
    canonicalPath: "/ai/",
    title: "Distributed AI Inference — CyberFly",
    description:
      "Run LLM chat, Matryoshka text and multimodal embeddings, multilingual OCR, and neural TTS across native llama.cpp, NCNN, and ONNX Runtime nodes.",
    jsonLd: [
      breadcrumbLd([
        ["Home", "/"],
        ["AI Inference", "/ai/"],
      ]),
    ],
    mainHtml: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>AI Inference</span></nav>
        <div class="cluster">
          <span class="badge badge-preview">Developer Preview</span>
          <span class="mono" style="font-size:0.8rem;color:var(--text-muted)">/v1/chat/completions &middot; /v1/embeddings &middot; /v1/ocr &middot; /v1/audio/speech</span>
        </div>
        <h1 class="mt-2">Distributed AI Inference</h1>
        <p class="section-lead" style="max-width:64ch">Execute local or peer-routed inference over Iroh QUIC streams with cooperative cancellation, pre-response failover, and cryptographic usage receipts.</p>
      </div>
    </section>

    <section class="section">
      <div class="container grid-2">
        <article class="card">
          <h3>Text &amp; Multimodal Chat (llama.cpp + mtmd)</h3>
          <p>Stream UTF-8 SSE tokens from <code>gemma-4-e4b-it</code> with configurable temperature, top-p, top-k, seed, repeat penalty, and KV-slot reuse.</p>
          <p class="mono" style="font-size:0.82rem;color:var(--accent)">POST /v1/chat/completions &middot; POST /v1/requests/{id}/cancel</p>
        </article>
        <article class="card">
          <h3>Text &amp; Image Embeddings (Matryoshka)</h3>
          <p>Generate 128, 256, 512, or 768-dimensional dense vectors with query/document mode prefixes via <code>embeddinggemma-2</code>.</p>
          <p class="mono" style="font-size:0.82rem;color:var(--accent)">POST /v1/embeddings &middot; POST /v1/embeddings/multimodal</p>
        </article>
        <article class="card">
          <h3>Multilingual OCR &amp; PDFs (NCNN)</h3>
          <p>Run PP-OCRv5/v6 detection, angle classification, and recognition across Tamil, Telugu, Hindi, Arabic, and English with sandboxed PDF rasterization.</p>
          <p class="mono" style="font-size:0.82rem;color:var(--accent)">POST /v1/ocr &middot; Profiles: v5, v6_tiny, v6_small, v6_medium</p>
        </article>
        <article class="card">
          <h3>Neural Speech Synthesis (ONNX Runtime)</h3>
          <p>Generate WAV, PCM16, or PCM-F32 audio using <code>mithi-tiny</code> for Tamil-English code-mixed speech and <code>supertonic-3</code> for multilingual voices.</p>
          <p class="mono" style="font-size:0.82rem;color:var(--accent)">POST /v1/audio/speech</p>
        </article>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="section-header">
          <div class="section-eyebrow">Distributed Execution Guarantees</div>
          <h2>Engineered for fault tolerance across independent peers.</h2>
        </div>
        <div class="grid-3">
          <div class="card">
            <h3>Signed Capability Routing</h3>
            <p>Schedulers match requests strictly to nodes advertising verified runtime health and model SHA-256 digests.</p>
          </div>
          <div class="card">
            <h3>Iroh Blob Weight Sync</h3>
            <p>Missing artifacts transfer cleanly between peers via BLAKE3-verified content addressing.</p>
          </div>
          <div class="card">
            <h3>Pre-Response Failover</h3>
            <p>Stalled or unreachable workers fail over cleanly before stream emission, bounded by idempotent keys.</p>
          </div>
        </div>
        <div class="mt-3 cluster">
          <a class="btn btn-primary" href="/models/">Inspect Model Specs</a>
          <a class="btn btn-secondary" href="/playground/">Open Playground</a>
        </div>
      </div>
    </section>`,
  });

  // 3. /compute/
  renderPage({
    filePath: "compute/index.html",
    canonicalPath: "/compute/",
    title: "Isolated Compute (Firecracker MicroVMs) — CyberFly",
    description:
      "Hardware-virtualized Linux KVM MicroVMs managed by Firecracker and Jailer over P2P leases with approved image catalogs and resource quotas.",
    jsonLd: [
      breadcrumbLd([
        ["Home", "/"],
        ["Isolated Compute", "/compute/"],
      ]),
    ],
    mainHtml: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>Isolated Compute</span></nav>
        <span class="badge badge-preview">Developer Preview (Linux KVM Host)</span>
        <h1 class="mt-2">Hardware-Isolated MicroVM Compute</h1>
        <p class="section-lead" style="max-width:64ch">Execute untrusted tenant workloads inside dedicated Firecracker MicroVMs backed by Linux KVM virtualization and fail-closed Jailer sandboxing.</p>
      </div>
    </section>

    <section class="section">
      <div class="container grid-2">
        <div class="stack-md">
          <h2>Strict Tenant &amp; Host Boundaries</h2>
          <p>Tenants never pass raw host paths or arbitrary binary locations. Nodes enforce an operator-approved image catalog verified by SHA-256 digest.</p>
          <ul style="color:var(--text-secondary);padding-left:1.15rem">
            <li><strong>Approved Catalog:</strong> Selection by <code>kernel_id</code> and <code>rootfs_id</code> validated against checksums.</li>
            <li><strong>Resource Quotas:</strong> Bounded vCPU count, MiB RAM, ephemeral disk quota, and automatic lease expiration.</li>
            <li><strong>Network Isolation:</strong> Private TAP interfaces with outbound traffic disabled by default (<code>allow_outbound_network: false</code>).</li>
            <li><strong>Remote P2P Provisioning:</strong> Gateways dispatch <code>ProvisionVm</code>, <code>GetVmStatus</code>, and <code>StopVm</code> over <code>/cyberfly/compute/1</code>.</li>
          </ul>
        </div>
        <div class="code-window" data-tabs>
          <div class="tab-bar">
            <div role="tablist" aria-label="Compute API">
              <button role="tab" type="button" id="tab-vm-req" aria-selected="true" aria-controls="panel-vm-req" tabindex="0">Provision Request</button>
              <button role="tab" type="button" id="tab-vm-status" aria-selected="false" aria-controls="panel-vm-status" tabindex="-1">Lifecycle Routes</button>
            </div>
            <button type="button" class="copy-btn" data-copy-code>Copy</button>
          </div>
          <div role="tabpanel" id="panel-vm-req" aria-labelledby="tab-vm-req">
            <pre class="code-pre"><code>POST /v1/compute/instances
Authorization: Bearer tenant-a:YOUR_API_SECRET

{
  "vcpu_count": 2,
  "mem_size_mib": 1024,
  "disk_quota_mib": 2048,
  "lease_duration_secs": 900,
  "kernel_id": "linux-6.1-x86_64",
  "rootfs_id": "alpine-worker-v1",
  "allow_outbound_network": false
}</code></pre>
          </div>
          <div role="tabpanel" id="panel-vm-status" aria-labelledby="tab-vm-status" hidden="until-found">
            <pre class="code-pre"><code>GET    /v1/compute/instances
POST   /v1/compute/instances
GET    /v1/compute/instances/{id}
DELETE /v1/compute/instances/{id}</code></pre>
          </div>
        </div>
      </div>
    </section>`,
  });

  // 4. /storage/
  renderPage({
    filePath: "storage/index.html",
    canonicalPath: "/storage/",
    title: "Distributed Peer-to-Peer Storage — CyberFly",
    description:
      "Content-addressed Iroh Blobs, signed Ed25519 CRDT state replication, Sled embedded storage, GraphQL APIs, and WebSocket subscriptions.",
    jsonLd: [
      breadcrumbLd([
        ["Home", "/"],
        ["P2P Storage", "/storage/"],
      ]),
    ],
    mainHtml: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>P2P Storage</span></nav>
        <span class="badge badge-available">Available</span>
        <h1 class="mt-2">Content-Addressed Storage &amp; CRDT Streams</h1>
        <p class="section-lead" style="max-width:64ch">Built on Iroh, Sled, and signed gossip streams to replicate structured records and large model weights across peers with cryptographic integrity.</p>
      </div>
    </section>

    <section class="section">
      <div class="container grid-3">
        <article class="card">
          <h3>Iroh Blobs</h3>
          <p>Store and stream gigabyte-scale GGUF checkpoints, NCNN models, or application bundles addressed strictly by BLAKE3 hash via <code>/blobs/upload</code> and <code>/blobs/{hash}</code>.</p>
        </article>
        <article class="card">
          <h3>Signed CRDT State</h3>
          <p>Conflict-free replicated key-value entries authenticated by Ed25519 signatures, enabling verifiable decentralized databases and IoT channels.</p>
        </article>
        <article class="card">
          <h3>Storage-Only Mode</h3>
          <p>Compiled cleanly with default features on Linux, Windows, macOS, and ARM hardware with zero ML/C++ build dependencies.</p>
        </article>
      </div>
    </section>`,
  });

  // 5. /edge/
  renderPage({
    filePath: "edge/index.html",
    canonicalPath: "/edge/",
    title: "Mobile & Edge Compute — CyberFly",
    description:
      "Policy-governed CyberFly Waft mobile workers (Android & iOS) and real-time IoT device messaging with thermal, battery, RAM, and Wi-Fi safeguards.",
    jsonLd: [
      breadcrumbLd([
        ["Home", "/"],
        ["Mobile & Edge", "/edge/"],
      ]),
    ],
    mainHtml: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>Mobile &amp; Edge</span></nav>
        <span class="badge badge-dev">In Development</span>
        <h1 class="mt-2">Policy-Governed Mobile &amp; Edge Compute</h1>
        <p class="section-lead" style="max-width:64ch">Powered by the pure-Rust CyberFly Waft mobile client (Android &amp; iOS), mobile AI participation is strictly opt-in and guarded by power, thermal, network, and memory constraints before any capability is advertised.</p>
      </div>
    </section>

    <section class="section">
      <div class="container grid-2">
        <article class="card">
          <h3>Opt-In Safety Policies</h3>
          <p>Edge AI workers remain disabled until explicitly enabled by the device owner and pass live checks:</p>
          <ul style="color:var(--text-secondary);padding-left:1.15rem">
            <li>Charging-required &amp; minimum battery threshold gates</li>
            <li>Wi-Fi-only asset download enforcement</li>
            <li>CPU/skin thermal throttling &amp; background cancellation</li>
            <li><a href="https://github.com/cyberfly-io/cyberfly-waft" rel="noopener">CyberFly Waft Mobile Client</a> — unified Rust P2P &amp; edge runtime</li>
          </ul>
        </article>
        <article class="card">
          <h3>Platform-Matched Profiles</h3>
          <p>CyberFly Waft automatically selects compact mobile packages on smartphones and full Gemma 4 E4B checkpoints on desktop computers:</p>
          <ul style="color:var(--text-secondary);padding-left:1.15rem">
            <li><strong>Mobile (Android / iOS):</strong> <code>gemma-4-e2b-it-litert</code> &amp; <code>embeddinggemma-2-text-270m</code> (LiteRT-LM)</li>
            <li><strong>Desktop (Windows / Linux / macOS):</strong> <code>gemma-4-e4b-it-qat</code> &amp; <code>embeddinggemma-2</code></li>
            <li>Signed device discovery over <code>cyberfly-discovery-v2-postcard</code></li>
          </ul>
        </article>
      </div>
    </section>`,
  });
}
