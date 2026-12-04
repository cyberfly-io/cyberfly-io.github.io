# CyberFly website release review

The release candidate on `feat/decentralized-cloud-website` positions CyberFly around AI, Compute, Database and Storage. It retains the static GitHub Pages architecture, custom domain, existing logo, token economics and wallet destination. The work was developed locally from website revision `332d3e4` and checked against Rust revision `25481e5580795a850a6bdf1066e35443cbcaf438`. Publishing and merging remain subject to release approval.

## Build and verification

Node 22.12.0 generated 28 directory index pages. The static audit passed all 30 public HTML routes, including both legacy documents. A repeated build produced identical tracked output. All 21 distinct external link targets in the generated directory pages returned HTTP 200 during the release check.

Chrome layout checks covered 360, 390, 768, 1440 and 1920 CSS pixels on all 30 routes. Browser checks covered navigation and dismissal, mobile menus, theme switching, copied examples, filtering, empty states, pagination, API failures and legacy fragment routing. Development gateway tests exercised streaming chat, reset, embeddings, OCR geometry, speech and console operations against intercepted responses. The public resilience summary was also read successfully from a browser without credentials. Local signatures were exercised with real Ed25519 verification, including rejection of changed signed bytes.

### Mobile Lighthouse measurements

| Route | Performance | Accessibility | SEO |
| --- | ---: | ---: | ---: |
| Homepage | 97 | 100 | 100 |
| AI | 99 | 100 | 100 |
| Compute | 98 | 100 | 100 |
| Database | 98 | 100 | 100 |
| Storage | 99 | 100 | 100 |

These are local simulated-mobile measurements. Production field metrics and manual assistive-technology conformance remain outside this verification. See [performance](PERFORMANCE_REPORT.md), [accessibility](ACCESSIBILITY_REPORT.md), [search discovery](SEO_GEO_AEO_REPORT.md), [browser results](verification/browser.json) and [Lighthouse data](verification/lighthouse.json).

### Screenshots

| Page | Desktop | Mobile |
| --- | --- | --- |
| Home | [1440](verification/screenshots/home-1440.png) | [390](verification/screenshots/home-390.png) |
| AI | [1440](verification/screenshots/ai-1440.png) | [390](verification/screenshots/ai-390.png) |
| Compute | [1440](verification/screenshots/compute-1440.png) | [390](verification/screenshots/compute-390.png) |
| Database | [1440](verification/screenshots/database-1440.png) | [390](verification/screenshots/database-390.png) |
| Storage | [1440](verification/screenshots/storage-1440.png) | [390](verification/screenshots/storage-390.png) |

## Routes

- Main and products — /, /ai/, /compute/, /database/, /storage/
- Developers — /developers/, /playground/, /console/, /security/, /models/
- Model detail paths under /models/ — gemma-4-e4b-it-qat/, embeddinggemma-2/, pp-ocrv5/, mithi-tiny/, supertonic-3/, gemma-4-e2b-it-litert-lm/, embeddinggemma-2-text-270m-litert-lm/
- Network and pricing — /nodes/, /network/, /status/, /hardware/, /edge/, /pricing/
- Ecosystem — /ecosystem/, /token/, /wallet/, /iot/, /roadmap/, /balance.html, /privacy_policy.html

## Integration and outstanding acceptance

The public node exposes a GraphQL resilience summary. Preview REST calls require an authorized gateway serving the feature-branch API. The playground constructs requests offline and displays actual responses only after connection. The console uses existing contracts for models, usage, compute inventory, database queries and blobs. Key administration, hosted account creation and billing depend on contracts outside this revision.

Storage and database availability describes the self-hosted software. Linux native inference, live ONNX weights, multi-host acceptance, Firecracker on KVM and physical-device inference remain pending. Approved prices and production benchmarks are unavailable. See [integration matrix](BACKEND_INTEGRATION_MATRIX.md) and [product availability](PRODUCT_AVAILABILITY.md).

## Security and release procedure

Independent workers can access plaintext inputs. Operators must restrict private database and blob access at the gateway. The versioned REST API uses the client secret from the configured tenant entry. Browser tools retain credentials in page memory and require a suitable HTTPS or loopback endpoint. Cross-origin gateways must implement the required preflight and access policy.

Run the generator and static audit, review the screenshots and browser evidence, then record the current production SHA. On approval, publish the reviewed static files using the configured GitHub Pages source. To roll back, restore the previous production revision through the same deployment process and check the domain, product links, wallet, balance checker and sitemap. See [deployment and rollback guide](DEPLOYMENT_GUIDE.md) and [URL migration plan](REDIRECT_MIGRATION_PLAN.md).

## Implementation commits

| Commit | Change |
| --- | --- |
| 332d3e4 | Website baseline |
| a7a106b | Repository audit and positioning |
| 93a2b20 | Design system, homepage, products and operator information |
| 0cfa82d | Database, security, console and backend contracts |
| 55faabe | Model catalog, developer portal, playground and explorer |
| 0607e71 | Generated routes, sitemap and migration instructions |
| 08ef804 | Public telemetry and verified developer interactions |
| 376c3dd | Access boundaries and visual audit fixes |
