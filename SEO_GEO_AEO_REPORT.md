# Search and answer-engine review

The generated site exposes 30 public HTML routes, including seven model details and two preserved standalone ecosystem pages. A static build places product definitions, availability, architecture, FAQs and developer examples in the initial HTML. The catalog filters progressively in the browser. Each model detail has its own searchable URL.

## Crawl and metadata checks

- All 30 routes had a unique title, a unique meta description, exactly one H1 and a canonical link matching their sitemap URL. The sitemap includes the two preserved standalone pages.
- The static audit parsed all structured-data blocks, checked image alternative attributes, and resolved internal asset and page references. An additional check resolved local linked fragments against their destination documents with zero missing fragment IDs.
- The shared template sets Open Graph and social card metadata. The new sharing image is a 1200 × 630 PNG derived from the homepage artwork. The homepage identifies the organization and application. Generated interior pages include breadcrumbs where relevant.
- The robots policy permits public crawling and lists the sitemap. The machine-readable product overview links to source material, models, the operator portal and developer guidance, with preview status identified. Search indexing, ranking and third-party answer citations depend on external services.
- Mobile Lighthouse scored SEO 100 on the homepage and all four products. These scores cover the sampled pages. [Measurements](verification/lighthouse.json)

## Link destinations

On December 4, 2026, 22 of the 24 distinct external HTTPS destinations linked from the sitemap pages returned HTTP 200, including the documentation site, backend sources, model cards, and wallet gateway. Both Telegram destinations produced connection errors from this environment. Their reachability remains unverified. [External link results](verification/external-links.json)

The browser validated the historical token, tokenomics, roadmap and solutions fragment destinations. Existing standalone balance and privacy URLs resolve directly. [URL preservation](REDIRECT_MIGRATION_PLAN.md)
