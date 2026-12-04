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

export function buildEcoPages() {
  // 1. /ecosystem/
  renderPage({
    filePath: "ecosystem/index.html",
    canonicalPath: "/ecosystem/",
    title: "CyberFly Ecosystem — Open Source, CFLY Token & Community",
    description:
      "Explore the open-source CyberFly Rust node, mobile edge app, web wallet, Kadena CFLY tokenomics, and community channels.",
    jsonLd: [
      breadcrumbLd([
        ["Home", "/"],
        ["Ecosystem", "/ecosystem/"],
      ]),
    ],
    mainHtml: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>Ecosystem</span></nav>
        <h1>CyberFly Ecosystem</h1>
        <p class="section-lead" style="max-width:66ch">Open-source node runtimes, edge clients, developer SDKs, and the Kadena-based CFLY incentive layer working together under one protocol.</p>
      </div>
    </section>

    <section class="section">
      <div class="container grid-3">
        <article class="card">
          <h3>CyberFly Rust Node</h3>
          <p>Core daemon implementing Iroh QUIC transport, Sled/CRDT storage, OpenAI-style AI APIs, NCNN/ONNX inference, and Firecracker compute leases.</p>
          <div class="card-footer"><span class="mono" style="font-size:0.78rem">GitHub</span><a href="https://github.com/cyberfly-io/cyberfly-rust-node" rel="noopener">Repository &rarr;</a></div>
        </article>
        <article class="card">
          <h3>CFLY Token &amp; Balance</h3>
          <p>Fixed-supply Kadena Pact module (<code>free.cyberfly_token</code>) with live on-chain balance and DEX liquidity lookup tools.</p>
          <div class="card-footer"><a href="/token/">Tokenomics &rarr;</a><a href="/balance.html">Balance Checker &rarr;</a></div>
        </article>
        <article class="card">
          <h3>Wallet &amp; IoT Devices</h3>
          <p>Access the decentralized web wallet hosted via IPFS or connect IoT devices and edge nodes via signed channels.</p>
          <div class="card-footer"><a href="/wallet/">Web Wallet &rarr;</a><a href="/iot/">IoT &amp; Devices &rarr;</a></div>
        </article>
      </div>
    </section>`,
  });

  // 2. /token/
  renderPage({
    filePath: "token/index.html",
    canonicalPath: "/token/",
    title: "CFLY Tokenomics — CyberFly",
    description:
      "Exact allocation schedule and technical contract parameters for CyberFly (CFLY / free.cyberfly_token) on Kadena mainnet01.",
    jsonLd: [
      breadcrumbLd([
        ["Home", "/"],
        ["Tokenomics", "/token/"],
      ]),
    ],
    mainHtml: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>CFLY Token</span></nav>
        <span class="mono" style="font-size:0.82rem;color:var(--accent)">Kadena mainnet01 &middot; Module: free.cyberfly_token</span>
        <h1 class="mt-2">CFLY Tokenomics</h1>
        <p class="section-lead" style="max-width:66ch">Fixed maximum supply of <strong>100,000,000 CFLY</strong> aligning long-term node operators, protocol development, and liquidity.</p>
      </div>
    </section>

    <section class="section">
      <div class="container stack-lg">
        <div class="table-wrap" tabindex="0">
          <table class="spec-table">
            <thead><tr><th>Allocation</th><th>Share</th><th>Tokens (CFLY)</th><th>Notes</th></tr></thead>
            <tbody>
              <tr><td>Node Reward</td><td>40%</td><td>40,000,000</td><td>Incentives for active node uptime and verified work</td></tr>
              <tr><td>Liquidity</td><td>20%</td><td>20,000,000</td><td>Decentralized exchange market depth</td></tr>
              <tr><td>Team</td><td>14%</td><td>14,000,000</td><td>Locked until 2026 with 2-year vesting</td></tr>
              <tr><td>Platform Development</td><td>10%</td><td>10,000,000</td><td>Core protocol and runtime engineering</td></tr>
              <tr><td>Initial Burn</td><td>10%</td><td>10,000,000</td><td>Permanently removed from circulation</td></tr>
              <tr><td>Marketing &amp; Partnership</td><td>5%</td><td>5,000,000</td><td>Ecosystem integrations and growth</td></tr>
              <tr><td>Airdrop</td><td>1%</td><td>1,000,000</td><td>Early community distribution</td></tr>
            </tbody>
          </table>
        </div>
        <div class="cluster">
          <a class="btn btn-primary" href="/balance.html">Open Token Balance Checker</a>
          <a class="btn btn-secondary" href="/wallet/">Launch Web Wallet</a>
        </div>
      </div>
    </section>`,
  });

  // 3. /wallet/
  renderPage({
    filePath: "wallet/index.html",
    canonicalPath: "/wallet/",
    title: "CyberFly Web Wallet",
    description:
      "Access the CyberFly Kadena wallet bundle and check live CFLY account balances and swap market quotes.",
    jsonLd: [
      breadcrumbLd([
        ["Home", "/"],
        ["Wallet", "/wallet/"],
      ]),
    ],
    mainHtml: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>Wallet</span></nav>
        <h1>CyberFly Wallet</h1>
        <p class="section-lead" style="max-width:66ch">Manage Kadena <code>free.cyberfly_token</code> accounts using the preserved decentralized web wallet or inspect real-time on-chain balances.</p>
      </div>
    </section>

    <section class="section">
      <div class="container grid-2">
        <article class="card">
          <h3>IPFS Web Wallet</h3>
          <p>Open the preserved decentralized CyberFly web wallet served via content-addressed IPFS gateway.</p>
          <div class="card-footer">
            <a class="btn btn-primary" href="https://node.cyberfly.io/files?cid=bagaaiera7ggi35jy6tuckbxctbkjuozkcxd33kvfuoc2jc4hp5sxogyez73a" rel="noopener">Open Web Wallet &rarr;</a>
          </div>
        </article>
        <article class="card">
          <h3>Live Balance Checker</h3>
          <p>Inspect live <code>k:account</code> token balances, locked status, and DEX pair data directly in your browser.</p>
          <div class="card-footer">
            <a class="btn btn-secondary" href="/balance.html">Open Balance Checker &rarr;</a>
          </div>
        </article>
      </div>
    </section>`,
  });

  // 4. /iot/
  renderPage({
    filePath: "iot/index.html",
    canonicalPath: "/iot/",
    title: "IoT & Signed Device Telemetry — CyberFly",
    description:
      "Connect microcontrollers, gateways, and edge sensors to CyberFly using signed Ed25519 pubsub channels, GraphQL queries, and WebSockets.",
    jsonLd: [
      breadcrumbLd([
        ["Home", "/"],
        ["IoT & Devices", "/iot/"],
      ]),
    ],
    mainHtml: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>IoT &amp; Devices</span></nav>
        <span class="badge badge-available">Available</span>
        <h1 class="mt-2">Signed IoT &amp; Device Messaging</h1>
        <p class="section-lead" style="max-width:66ch">Every CyberFly node retains fast Ed25519-authenticated key-value stores, GraphQL filtering, and real-time WebSocket subscriptions for IoT telemetry and automation.</p>
      </div>
    </section>

    <section class="section">
      <div class="container grid-2">
        <article class="card">
          <h3>Verified Device Identity</h3>
          <p>Devices sign state mutations with their Ed25519 keypair before publishing across the Iroh P2P gossip layer, eliminating central MQTT brokers as single points of failure.</p>
        </article>
        <article class="card">
          <h3>Edge AI Integration</h3>
          <p>Combine lightweight IoT telemetry nodes with nearby CyberFly AI gateways to summarize sensor anomalies, parse documents, or synthesize spoken alerts.</p>
        </article>
      </div>
    </section>`,
  });

  // 5. /roadmap/
  renderPage({
    filePath: "roadmap/index.html",
    canonicalPath: "/roadmap/",
    title: "Engineering Roadmap — CyberFly",
    description:
      "CyberFly engineering phases across P2P storage, security-hardened AI control planes, native Linux runtimes, Firecracker MicroVMs, and provider economics.",
    jsonLd: [
      breadcrumbLd([
        ["Home", "/"],
        ["Roadmap", "/roadmap/"],
      ]),
    ],
    mainHtml: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>Roadmap</span></nav>
        <h1>Engineering Roadmap</h1>
        <p class="section-lead" style="max-width:66ch">Grounded engineering milestones mapped directly to verified repository releases and runtime acceptance testing.</p>
      </div>
    </section>

    <section class="section">
      <div class="container grid-3">
        <article class="card">
          <span class="badge badge-available">Phase 1 &middot; Completed</span>
          <h3>Control Plane &amp; Security Hardening</h3>
          <p>Iroh QUIC P2P mesh, Sled + CRDT persistence, tenant-scoped Bearer authentication, SSRF/image-bomb/PDF sandboxing, idempotent metering, and P2P MicroVM RPCs.</p>
        </article>
        <article class="card">
          <span class="badge badge-dev">Phase 2 &middot; In Progress</span>
          <h3>Native Linux &amp; Edge Acceptance</h3>
          <p>Reproducible native <code>llama.cpp</code>, NCNN OCR, and ONNX TTS builds; KVM Firecracker concurrency verification; opt-in mobile LiteRT-LM safety gating.</p>
        </article>
        <article class="card">
          <span class="badge badge-planned">Phase 3 &middot; Planned</span>
          <h3>Calibrated Pricing &amp; Settlement</h3>
          <p>Publish empirical latency/throughput benchmarks, finalize usage pricing tiers, and connect automated CFLY settlement to signed usage receipts.</p>
        </article>
      </div>
    </section>`,
  });
}
