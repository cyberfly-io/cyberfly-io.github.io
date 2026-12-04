import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const inlineThemeScript = `<script>
(() => {
  try {
    const saved = localStorage.getItem("color-scheme");
    if (saved === "dark" || saved === "light" || saved === "dark light") {
      document.querySelector('meta[name="color-scheme"]')?.setAttribute("content", saved);
      document.documentElement.style.colorScheme = saved;
    }
  } catch {}
})();
</script>`;

function renderHead({ title, description, canonicalPath, jsonLd = [], extraHead = "" }) {
  const canonicalUrl = `https://cyberfly.io${canonicalPath}`;
  const ldBlocks = jsonLd
    .map(
      (obj) =>
        `  <script type="application/ld+json">${JSON.stringify(obj)}</script>`
    )
    .join("\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="dark light" />
${inlineThemeScript}
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <meta name="theme-color" content="#080D17" />
  <link rel="canonical" href="${canonicalUrl}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="CyberFly" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:url" content="${canonicalUrl}" />
  <meta property="og:image" content="https://cyberfly.io/assets/images/website.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <meta name="twitter:image" content="https://cyberfly.io/assets/images/website.png" />
  <link rel="icon" type="image/png" href="/assets/images/newlogo.png" />
  <link rel="apple-touch-icon" href="/assets/images/icons/cyberfly-logo-updated.png" />
  <link rel="manifest" href="/manifest.json" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap" />
  <link rel="stylesheet" href="/css/cyberfly.css" />
${ldBlocks}
${extraHead}
</head>`;
}

const headerHtml = `  <a class="skip-link" href="#main-content">Skip to main content</a>
  <header class="site-header">
    <div class="container nav-inner">
      <a class="brand-link" href="/">
        <img src="/assets/images/newlogo.png" alt="CyberFly" width="30" height="30" />
        <span>CyberFly</span>
      </a>

      <nav class="nav-primary" aria-label="Primary">
        <ul class="nav-list">
          <li>
            <button type="button" class="nav-dropdown-trigger" aria-expanded="false" aria-controls="menu-platform" popovertarget="menu-platform">
              Platform
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
          </li>
          <li>
            <button type="button" class="nav-dropdown-trigger" aria-expanded="false" aria-controls="menu-developers" popovertarget="menu-developers">
              Developers
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
          </li>
          <li>
            <button type="button" class="nav-dropdown-trigger" aria-expanded="false" aria-controls="menu-network" popovertarget="menu-network">
              Network
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
          </li>
          <li>
            <button type="button" class="nav-dropdown-trigger" aria-expanded="false" aria-controls="menu-ecosystem" popovertarget="menu-ecosystem">
              Ecosystem
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
          </li>
          <li><a class="nav-link" href="/pricing/">Pricing</a></li>
        </ul>
      </nav>

      <div class="nav-actions">
        <button type="button" class="theme-toggle" data-theme-toggle aria-label="Color theme: Dark. Click to cycle theme.">
          <span class="mono" data-theme-label>Dark</span>
        </button>
        <a class="btn btn-primary btn-sm nav-desktop-cta" href="/developers/">Start Building</a>
        <button type="button" class="nav-mobile-trigger" popovertarget="mobile-nav" aria-label="Open navigation menu">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3 5H17M3 10H17M3 15H17" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/></svg>
        </button>
      </div>
    </div>

    <div id="menu-platform" popover="auto" class="nav-dropdown-panel">
      <a class="nav-dropdown-item" href="/ai/"><strong>Distributed AI Inference</strong><span>LLMs, embeddings, OCR &amp; TTS via unified APIs</span></a>
      <a class="nav-dropdown-item" href="/compute/"><strong>Isolated Compute</strong><span>Firecracker MicroVMs with Linux KVM isolation</span></a>
      <a class="nav-dropdown-item" href="/storage/"><strong>P2P Storage</strong><span>Iroh Blobs, signed CRDT streams &amp; Sled KV</span></a>
      <a class="nav-dropdown-item" href="/edge/"><strong>Mobile &amp; Edge Compute</strong><span>CyberFly Waft (Android/iOS) &amp; opt-in LiteRT-LM</span></a>
      <a class="nav-dropdown-item" href="/models/"><strong>Model Catalog</strong><span>Gemma 4, EmbeddingGemma 2, PP-OCRv5/v6 &amp; TTS</span></a>
    </div>

    <div id="menu-developers" popover="auto" class="nav-dropdown-panel">
      <a class="nav-dropdown-item" href="/developers/"><strong>Developer Quickstart</strong><span>REST, GraphQL, SSE streaming &amp; SDK examples</span></a>
      <a class="nav-dropdown-item" href="/playground/"><strong>Interactive Playground</strong><span>Test endpoints live or preview request payloads</span></a>
      <a class="nav-dropdown-item" href="/nodes/"><strong>Run a Node</strong><span>Deploy storage, AI inference or compute workers</span></a>
      <a class="nav-dropdown-item" href="/hardware/"><strong>Hardware &amp; IoT Nodes</strong><span>Raspberry Pi, SBC, dedicated server &amp; Docker setups</span></a>
    </div>

    <div id="menu-network" popover="auto" class="nav-dropdown-panel">
      <a class="nav-dropdown-item" href="/network/"><strong>Network Explorer</strong><span>Connect a gateway to inspect peers &amp; capacity</span></a>
      <a class="nav-dropdown-item" href="/status/"><strong>Network Status</strong><span>Runtime verification &amp; component availability</span></a>
      <a class="nav-dropdown-item" href="/roadmap/"><strong>Roadmap</strong><span>Delivered phases, active validation &amp; next milestones</span></a>
    </div>

    <div id="menu-ecosystem" popover="auto" class="nav-dropdown-panel">
      <a class="nav-dropdown-item" href="/ecosystem/"><strong>Ecosystem Overview</strong><span>Open-source repositories, tools &amp; community</span></a>
      <a class="nav-dropdown-item" href="/token/"><strong>CFLY Tokenomics</strong><span>Kadena free.cyberfly_token (100M fixed supply)</span></a>
      <a class="nav-dropdown-item" href="/wallet/"><strong>CyberFly Wallet</strong><span>Web wallet access &amp; balance verification</span></a>
      <a class="nav-dropdown-item" href="/balance.html"><strong>Token Balance Checker</strong><span>Inspect live Kadena CFLY balances &amp; liquidity</span></a>
      <a class="nav-dropdown-item" href="/iot/"><strong>IoT &amp; Device Messaging</strong><span>Signed real-time telemetry over P2P pubsub</span></a>
    </div>

    <div id="mobile-nav" popover="auto" class="mobile-drawer" aria-label="Mobile Navigation">
      <div class="mobile-drawer-group">
        <div class="mobile-drawer-label">Platform</div>
        <div class="mobile-drawer-links">
          <a href="/ai/">Distributed AI Inference</a>
          <a href="/compute/">Isolated Compute</a>
          <a href="/storage/">P2P Storage</a>
          <a href="/edge/">Mobile &amp; Edge Compute</a>
          <a href="/models/">Model Catalog</a>
        </div>
      </div>
      <div class="mobile-drawer-group">
        <div class="mobile-drawer-label">Developers</div>
        <div class="mobile-drawer-links">
          <a href="/developers/">API Quickstart</a>
          <a href="/playground/">Playground</a>
          <a href="/nodes/">Run a Node</a>
          <a href="/hardware/">Hardware Requirements</a>
        </div>
      </div>
      <div class="mobile-drawer-group">
        <div class="mobile-drawer-label">Network &amp; Ecosystem</div>
        <div class="mobile-drawer-links">
          <a href="/network/">Network Explorer</a>
          <a href="/status/">Status</a>
          <a href="/roadmap/">Roadmap</a>
          <a href="/pricing/">Pricing</a>
          <a href="/token/">CFLY Tokenomics</a>
          <a href="/balance.html">Balance Checker</a>
          <a href="/wallet/">Wallet</a>
          <a href="/iot/">IoT &amp; Telemetry</a>
        </div>
      </div>
      <div class="mt-2">
        <a class="btn btn-primary" style="width:100%" href="/developers/">Start Building</a>
      </div>
    </div>
  </header>`;

const footerHtml = `  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="stack-sm">
          <a class="brand-link" href="/">
            <img src="/assets/images/newlogo.png" alt="CyberFly" width="28" height="28" />
            <span>CyberFly</span>
          </a>
          <p style="font-size:0.9rem">Open-source decentralized cloud infrastructure for distributed AI inference, isolated compute, P2P storage and edge workloads.</p>
          <p class="mono" style="font-size:0.78rem;color:var(--text-muted)">One network. Infinite possibilities.</p>
        </div>

        <div>
          <div class="footer-heading">Platform</div>
          <ul class="footer-links">
            <li><a href="/ai/">AI Inference</a></li>
            <li><a href="/compute/">Isolated Compute</a></li>
            <li><a href="/storage/">P2P Storage</a></li>
            <li><a href="/edge/">Mobile &amp; Edge</a></li>
            <li><a href="/models/">Model Catalog</a></li>
          </ul>
        </div>

        <div>
          <div class="footer-heading">Developers</div>
          <ul class="footer-links">
            <li><a href="/developers/">API Reference</a></li>
            <li><a href="/playground/">Playground</a></li>
            <li><a href="/nodes/">Run a Node</a></li>
            <li><a href="/hardware/">Hardware Setup</a></li>
            <li><a href="https://docs.cyberfly.io" rel="noopener">Documentation</a></li>
          </ul>
        </div>

        <div>
          <div class="footer-heading">Network</div>
          <ul class="footer-links">
            <li><a href="/network/">Network Explorer</a></li>
            <li><a href="/status/">System Status</a></li>
            <li><a href="/roadmap/">Roadmap</a></li>
            <li><a href="/pricing/">Pricing</a></li>
            <li><a href="https://github.com/cyberfly-io/cyberfly-rust-node" rel="noopener">GitHub Repository</a></li>
          </ul>
        </div>

        <div>
          <div class="footer-heading">Ecosystem</div>
          <ul class="footer-links">
            <li><a href="/ecosystem/">Ecosystem Overview</a></li>
            <li><a href="/token/">CFLY Tokenomics</a></li>
            <li><a href="/wallet/">Web Wallet</a></li>
            <li><a href="/balance.html">Balance Checker</a></li>
            <li><a href="/iot/">IoT &amp; Devices</a></li>
            <li><a href="/privacy_policy.html">Privacy Policy</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>CyberFly Open Infrastructure Project</span>
        <div class="cluster">
          <a href="https://github.com/cyberfly-io" rel="noopener">GitHub</a>
          <a href="https://t.me/cyberfly_io" rel="noopener">Telegram</a>
          <a href="https://x.com/cyberfly_io" rel="noopener">X / Twitter</a>
          <a href="/llms.txt">llms.txt</a>
        </div>
      </div>
    </div>
  </footer>`;

function renderPage({ filePath, title, description, canonicalPath, jsonLd = [], mainHtml, extraScripts = [], extraHead = "" }) {
  const scriptsHtml = [
    `<script src="/js/nav.js" defer></script>`,
    `<script src="/js/tabs.js" defer></script>`,
    ...extraScripts,
  ].join("\n  ");

  const full = `${renderHead({ title, description, canonicalPath, jsonLd, extraHead })}
<body>
${headerHtml}
  <main id="main-content">
${mainHtml}
  </main>
${footerHtml}
  ${scriptsHtml}
</body>
</html>
`;

  const outPath = path.join(ROOT, filePath);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, full, "utf8");
  console.log(`Generated ${filePath}`);
}

export { renderPage, escapeHtml, ROOT };
