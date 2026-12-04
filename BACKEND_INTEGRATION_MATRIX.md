# Backend integration matrix

The local backend and the remote feature branch both resolved to **25481e5580795a850a6bdf1066e35443cbcaf438** during this audit. Paths below refer to that revision. A reachable, authorized node is needed to verify a particular deployment.

| Interface | Source | Contract and boundary |
| --- | --- | --- |
| Models | src/api_v1.rs | GET /v1/models returns manifests with runtime load information. A manifest alone does not establish live inference. |
| Chat | src/api_v1.rs | POST /v1/chat/completions supports streaming. POST /v1/requests/{id}/cancel addresses an active request. |
| Embeddings | src/api_v1.rs | POST /v1/embeddings and /v1/embeddings/multimodal. Consult the loaded model profile for dimensions and modalities. |
| OCR and speech | src/api_v1.rs | POST /v1/ocr and /v1/audio/speech. Runtime acceptance with real weights remains open. |
| Capacity | src/api_v1.rs | GET /v1/nodes and /v1/capacity report the gateway's observations. Results vary with peer connectivity. |
| Compute | src/api_v1.rs | GET/POST /v1/compute/instances and GET/DELETE /v1/compute/instances/{id}. The console lists instances. Live Linux KVM acceptance is pending. |
| Usage | src/api_v1.rs | GET /v1/usage returns authorized tenant records. Billing and invoice management lack a verified interface. |
| Credentials | src/api_v1.rs and src/security.rs | Authorization bearer or X-API-Key takes the provisioned secret. Tenant binding and enforcement belong to the gateway. Self-service sign-in, issuance and revocation are unavailable. |
| Database | src/graphql.rs and schema.graphql | POST /graphql. submitData verifies Ed25519 over literal dbName:key:value bytes. getAllJson includes per-record metadata. /schema.graphql exposes the deployed schema. |
| Filters | src/graphql.rs, src/storage.rs and src/filters.rs | JSONPath applies to one JSON key. Stream range, time-window and geo-radius queries have resolvers. Module-level reverse reads, aggregation, sorting and pagination do not establish equivalent public GraphQL fields. |
| Synchronization | src/sync.rs and src/crdt.rs | Local persistence, signed operation exchange and Automerge state. Peer disconnection and delivery delays permit divergent reads. |
| Blobs | src/graphql.rs and src/ipfs.rs | POST /blobs/upload accepts a multipart field named blob and returns a hash. GET /blobs/{hash} returns bytes. The adapter uses Iroh Blobs. CORS and retention are node-specific. |
| Health | src/graphql.rs and src/main.rs | /health and /ready are node probes. Metrics on one node cannot establish network-wide health. |

The console sends requests after an explicit action. Credentials stay in page memory. Requests omit ambient cookies, reject redirects and require HTTPS except on loopback. The frontend includes no account database or proxy.

[Backend revision](https://github.com/cyberfly-io/cyberfly-rust-node/tree/25481e5580795a850a6bdf1066e35443cbcaf438) · [Acceptance report](https://github.com/cyberfly-io/cyberfly-rust-node/blob/25481e5580795a850a6bdf1066e35443cbcaf438/docs/PHASE2_ACCEPTANCE_REPORT.md)

## Website contract verification

The six operations rendered for database examples and console reads validated against the backend SDL using GraphQL.js 16. The Python examples signed JSON and stream submissions with a generated Ed25519 key and verified the returned namespaced record key. Changing a single byte of either signed value failed verification. HTTP transport for this example test used an in-process fixture.

Chromium exercised six console operations against intercepted HTTP fixtures. The checks covered explicit submission, bearer headers, database variables, multipart field naming, blob download, disconnected messaging and clearing credentials after editing the gateway origin. No production tenant or model was contacted.

## Browser cross-origin deployment

In this revision, src/graphql.rs attaches the CORS policy to its GraphQL/blob router. src/main.rs subsequently merges the v1 router, whose middleware sets a body limit. For browser requests to another origin, the gateway reverse proxy must allow the specific website origin and required request headers and methods, including successful OPTIONS preflight on /v1 paths. A same-origin web/gateway deployment also works. Confirm this from the intended website origin using an authorized tenant credential before public release.

## Public node verification

On 4 December 2026, a browser on the local review origin successfully read the public node’s getNetworkResilienceSummary query. The homepage, network explorer and status page expose this credential-free, visitor-triggered reading. The same host returned HTML for GET /v1/models, /v1/nodes and /v1/capacity. Those responses do not verify a deployed preview gateway.

GraphQL and blob handlers do not call the v1 tenant authentication helper. A valid data signature authenticates a database write. It does not authorize reading a namespace or retrieving a blob. Operators serving private records or artifacts need an explicit access policy at the gateway boundary.
