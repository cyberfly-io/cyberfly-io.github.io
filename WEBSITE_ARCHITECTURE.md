# Website architecture

The site remains a dependency-free Node static generator with progressive browser JavaScript and checked-in directory index files. GitHub Pages serves the repository root using the existing CNAME. No application server is required. Run node scripts/generate-all.mjs from the website checkout to rebuild pages and sitemap together.

scripts/render-site.mjs owns page metadata, navigation, footer and document structure. The core, developer, ecosystem and platform modules supply crawlable page content. scripts/availability.mjs describes implementation scope. Interactive tools call a gateway configured by the visitor. Cross-origin access requires that gateway to allow the site origin. The browser cannot supply server-side authorization or hide secrets from its own operator.

The baseline at 332d3e4 generated 18 routes plus two legacy pages and passed the repository audit. Production still presented a Web3 IoT homepage at audit time. The redesign checkout already contained partial static product pages, token and wallet links, a theme controller, a playground and telemetry forms. The branch adds a database product, console, security page, catalog details and revised positioning.
