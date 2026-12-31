import {headerHtml} from "./navigation.mjs";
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
  <meta name="theme-color" content="#080A0D" />
  <link rel="canonical" href="${canonicalUrl}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="CyberFly" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:url" content="${canonicalUrl}" />
  <meta property="og:image" content="https://cyberfly.io/assets/images/cloud-social.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <meta name="twitter:image" content="https://cyberfly.io/assets/images/cloud-social.png" />
  <link rel="icon" type="image/png" href="/assets/images/newlogo.png" />
  <link rel="apple-touch-icon" href="/assets/images/icons/cyberfly-logo-updated.png" />
  <link rel="manifest" href="/manifest.json" />


  <link rel="stylesheet" href="/css/fonts.css" /><link rel="stylesheet" href="/css/cyberfly.css" /><link rel="stylesheet" href="/css/cloud.css" />
${ldBlocks}
${extraHead}
</head>`;
}

const footerHtml = `  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="stack-sm">
          <a class="brand-link" href="/">
            <img src="/assets/images/newlogo.png" alt="" width="28" height="28" />
            <span>CyberFly</span>
          </a>
          <p style="font-size:0.9rem">Open-source decentralized cloud infrastructure for distributed AI inference, isolated compute, distributed databases and content-addressed storage.</p>
          <p class="mono" style="font-size:0.78rem;color:var(--text-muted)">One network. Infinite possibilities.</p>
        </div>

        <div>
          <div class="footer-heading">Platform</div>
          <ul class="footer-links">
            <li><a href="/ai/">AI Inference</a></li>
            <li><a href="/compute/">Isolated Compute</a></li>
            <li><a href="/database/">Database</a></li>
            <li><a href="/storage/">Storage</a></li>
            <li><a href="/edge/">Mobile &amp; Edge</a></li>
            <li><a href="/models/">Model Catalog</a></li>
          </ul>
        </div>

        <div>
          <div class="footer-heading">Developers</div>
          <ul class="footer-links">
            <li><a href="/developers/">API Reference</a></li>
            <li><a href="/playground/">Playground</a></li>
            <li><a href="/run-node/">Run a Node</a></li>
            <li><a href="/nodes/">Node Roles &amp; Ops</a></li>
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
            <li><a href="/security/">Security</a></li>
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

export const routes = [];
function renderPage({ filePath, title, description, canonicalPath, jsonLd = [], mainHtml, extraScripts = [], extraHead = "" }) {
  routes.push(canonicalPath);
  const scriptsHtml = [
    `<script src="/js/nav.js" defer></script>`,
    `<script src="/js/tabs.js" defer></script>`,
    ...extraScripts,
  ].join("\n  ");

  const full = `${renderHead({ title, description, canonicalPath, jsonLd, extraHead })}
<body>
${headerHtml}
  <main id="main-content">
${mainHtml.replace(/<pre\b(?![^>]*\btabindex=)/g, '<pre tabindex="0"')}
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
