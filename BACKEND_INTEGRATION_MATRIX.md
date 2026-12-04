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
