const groups = {
  Products: [
    ["AI Inference", "/ai/"],
    ["Compute", "/compute/"],
    ["Database", "/database/"],
    ["Storage", "/storage/"],
  ],
  Developers: [
    ["Documentation", "/developers/"],
    ["API Reference", "/developers/#api-reference"],
    ["Model Catalog", "/models/"],
    ["Playground", "/playground/"],
    ["SDKs", "/developers/#sdks"],
    ["Console", "/console/"],
    ["Security", "/security/"],
    ["GitHub", "https://github.com/cyberfly-io/cyberfly-rust-node"],
  ],
  Network: [
    ["Run a Node", "/run-node/"],
    ["Node Roles & Ops", "/nodes/"],
    ["Network Explorer", "/network/"],
    ["Hardware Requirements", "/hardware/"],
    ["Edge and Mobile", "/edge/"],
    ["Network Status", "/status/"],
  ],
  Ecosystem: [
    ["Ecosystem", "/ecosystem/"],
    ["CFLY Token", "/token/"],
    ["Wallet", "/wallet/"],
    ["IoT", "/iot/"],
    ["Community", "https://t.me/cyberfly_io"],
    ["Roadmap", "/roadmap/"],
  ],
};
const links = (items, cls = "") =>
  items
    .map(([label, href]) => `<a class="${cls}" href="${href}">${label}</a>`)
    .join("");
const menus = Object.entries(groups);
export const headerHtml = `<a class="skip-link" href="#main-content">Skip to main content</a>
<header class="site-header"><div class="container nav-inner"><a class="brand-link" href="/"><img src="/assets/images/newlogo.png" alt="" width="30" height="30"><span>CyberFly</span></a>
<nav class="nav-primary" aria-label="Primary"><ul class="nav-list">${menus.map(([name]) => `<li><button class="nav-dropdown-trigger" popovertarget="menu-${name}" aria-controls="menu-${name}" aria-expanded="false">${name} <span aria-hidden="true">⌄</span></button></li>`).join("")}<li><a class="nav-link" href="/pricing/">Pricing</a></li></ul></nav>
<div class="nav-actions"><button class="theme-toggle" data-theme-toggle aria-label="Change color theme"><span data-theme-label>Dark</span></button><a class="btn btn-primary btn-sm nav-desktop-cta" href="/developers/">Get Started</a><button class="nav-mobile-trigger" popovertarget="mobile-nav" aria-label="Open navigation menu">Menu</button></div></div>
${menus.map(([name, items]) => `<div id="menu-${name}" popover="auto" class="nav-dropdown-panel">${links(items, "nav-dropdown-item")}</div>`).join("")}
<nav id="mobile-nav" popover="auto" class="mobile-drawer" aria-label="Mobile navigation">${menus.map(([name, items]) => `<div class="mobile-drawer-group"><div class="mobile-drawer-label">${name}</div><div class="mobile-drawer-links">${links(items)}</div></div>`).join("")}${links(
  [
    ["Pricing", "/pricing/"],
    ["Get Started", "/developers/"],
  ],
)}</nav></header>`;
