# Website Implementation Tracker

| Area | Route / File | Status | Notes |
|---|---|---|---|
| Design System | `css/cyberfly.css` | Completed | Dark `#080D17` / `#65E4CB` + accessible Light theme |
| Nav & Theme JS | `js/nav.js`, `js/tabs.js` | Completed | Popover dropdowns, ResizeObserver, WAI-ARIA tabs |
| Interactive Modules | `js/topology.js`, `js/playground.js`, `js/network.js` | Completed | Disconnected Preview Mode & explicit unavailable state |
| Homepage | `index.html` | Completed | 13 structured sections + preserved legacy anchors |
| Product Pages | `/ai/`, `/compute/`, `/storage/`, `/edge/` | Completed | Matched to verified `cyberfly-rust-node` architecture |
| Developer & Models | `/models/`, `/developers/`, `/playground/` | Completed | Exact `/v1/*`, `/blobs/*`, `/graphql` contracts |
| Operations & Network | `/nodes/`, `/network/`, `/status/`, `/hardware/`, `/pricing/` | Completed | Pricing deferred until empirical benchmarks complete |
| Ecosystem & Preserved | `/ecosystem/`, `/token/`, `/wallet/`, `/iot/`, `/roadmap/`, `balance.html`, `privacy_policy.html` | Completed | Kadena `100,000,000` CFLY tokenomics & wallet preserved |
| SEO & Manifests | `sitemap.xml`, `robots.txt`, `llms.txt`, `manifest.json`, `browserconfig.xml` | Completed | Audited with `scripts/audit-site.mjs` |
| Page Generator | `scripts/render-site.mjs`, `scripts/generate-all.mjs` | Completed | Clean reproducible static HTML build |
