# CyberFly SEO Audit & Remediation

## Issues Identified in Legacy Site

1. `sitemap.xml` contained fragment/hash URLs (`#features`, `#capabilities`, `#token`, `#roadmap`) alongside external subdomains (`docs.cyberfly.io`, `dev.cyberfly.io`), weakening canonical indexing.
2. `browserconfig.xml` referenced nonexistent `/notifications/` icon paths.
3. Root HTML linked directly to heavy unused bundles (`unpkg.com/ipfs/dist/index.min.js`) and lacked structured route hierarchy for AI, compute, models, developer docs, and network inspection.
4. `balance.html` lacked `<link rel="canonical">` and OpenGraph tags.

## Fixes Applied

- Updated `sitemap.xml` to index all 20 canonical on-domain HTML routes (`/` through `/wallet/`, `/balance.html`, `/privacy_policy.html`) with fragment URLs removed.
- Updated `robots.txt` to allow crawling across public routes, disallow `/scripts/` and `/_src/`, and point to `https://cyberfly.io/sitemap.xml`.
- Added `/llms.txt` summarizing CyberFly endpoints, models, and site routes for machine and LLM discovery.
- Fixed `browserconfig.xml` and `manifest.json` icon paths to verified `/assets/images/newlogo.png` and `/assets/images/icons/cyberfly-logo-updated.png` assets.
- Included canonical `<link rel="canonical">`, OpenGraph, Twitter Cards, unique `<h1>`, and valid JSON-LD (`Organization`, `WebSite`, `SoftwareApplication`, and `BreadcrumbList` on subpages) without fabricated ratings or search actions.
