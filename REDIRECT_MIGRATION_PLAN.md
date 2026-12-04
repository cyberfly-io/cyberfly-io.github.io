# URL migration

Keep every previously generated directory index and the standalone balance.html and privacy_policy.html pages. GitHub Pages resolves directory requests to their trailing-slash canonical URLs. Preserve CNAME, robots.txt and the sitemap location. The existing wallet and documentation continue at their original external destinations.

The legacy home and features fragments remain on the homepage. Capabilities targets the product grid. Token, tokenomics and roadmap fragments resolve to the associated ecosystem page with location.replace, keeping the back button usable. Fragment routing runs in the browser because fragments are never sent to the HTTP server. The footer also provides direct crawlable links.

Before publishing, check deep links on the candidate host, including /#tokenomics, /roadmap/, /wallet/, /balance.html and /privacy_policy.html. No domain migration is proposed.
