# Performance measurements

The homepage scored 97 for performance in a local mobile Lighthouse run on December 4, 2026. The four product pages scored 98–99. These measurements describe cold, uncompressed static responses from the local review server. Production latency, compression, cache policy and real-device results depend on the publishing environment.

| Page | Performance | Accessibility | SEO | FCP | LCP | TBT | CLS | Transfer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Previous homepage at 332d3e4 | 99 | 100 | 100 | 1.74 s | 1.77 s | 67 ms | 0.000 | 368 KiB |
| Homepage | 97 | 100 | 100 | 1.83 s | 2.27 s | 0 ms | 0.007 | 206 KiB |
| AI | 99 | 100 | 100 | 1.67 s | 1.82 s | 0 ms | 0.009 | 189 KiB |
| Compute | 98 | 100 | 100 | 1.82 s | 1.97 s | 0 ms | 0.010 | 190 KiB |
| Database | 98 | 100 | 100 | 1.82 s | 1.97 s | 0 ms | 0.004 | 196 KiB |
| Storage | 99 | 100 | 100 | 1.68 s | 1.90 s | 0 ms | 0.001 | 189 KiB |

The measurements used Lighthouse 12.8.2, Chrome 158.0.8127.89 on Windows, the default simulated mobile throttling profile and one navigation per route. The homepage transferred about 44% fewer bytes than the baseline. Its longer measured largest contentful paint was the main remaining opportunity in this run. The score difference between single runs includes measurement variability. No production field measurements were available for this release candidate.

## Reproduce

Generate the pages with `node scripts/generate-all.mjs` and serve the checkout using `python -m http.server 8737 --bind 127.0.0.1`. Point Lighthouse at each route using the same Chrome installation and flags. The measurement extract preserves full numeric precision, timestamps and tool version. [Measurement extract](verification/lighthouse.json)

```sh
npx lighthouse@12.8.2 http://127.0.0.1:8737/ --chrome-flags="--headless --disable-gpu" --only-categories=performance,accessibility,seo --output=json --output-path=homepage-lighthouse.json
```
