# Deployment review and rollback

Build with Node 22 or later from the website repository root. Run node scripts/generate-all.mjs and node scripts/audit-site.mjs. Check that a second generation leaves the tracked output unchanged. Preview locally with python -m http.server 8000 --bind 127.0.0.1 and review the primary product pages, menus, theme, gateway tools and legacy paths.

The GraphQL/blob router provides CORS separately from the feature branch’s /v1 router. For credentialed cross-origin preview requests, configure an authorized reverse proxy to permit the specific website origin, required methods and Authorization and Content-Type request headers, including OPTIONS preflight. The public telemetry button reads only the unauthenticated resilience summary.

The generated directory index pages, shared CSS, JavaScript, assets, CNAME, robots.txt and sitemap.xml belong together. Preserve the existing GitHub Pages publishing source and domain. After release approval, record the current production SHA and publish the reviewed revision using the repository's configured Pages process. Check the custom domain, sitemap, product deep links, legacy pages and browser console after publication.

To roll back, republish the recorded previous production SHA through the same Pages process, or revert the release change on the publishing branch and rebuild. Verify the domain and representative routes again. This website release requires no backend migration. Do not put gateway credentials in source, generated HTML or deployment configuration.
