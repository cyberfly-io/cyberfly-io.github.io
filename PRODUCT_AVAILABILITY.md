# Product availability

The [availability registry](scripts/availability.mjs) records product status. The evidence below refers to backend revision 25481e5580795a850a6bdf1066e35443cbcaf438. Self-hosted availability does not establish a public managed service or an SLA.

| Product | Status | Acceptance boundary |
| --- | --- | --- |
| Database | Available | Self-hosted local persistence, signed GraphQL writes and typed reads. Replication depends on connected peers. |
| Storage | Available | Self-hosted content-addressed Iroh Blobs upload/download. Persistence and replication depend on the operators holding content. |
| AI | Developer Preview | Local HTTP, QUIC and security test coverage for the control plane. Native llama.cpp and NCNN Linux builds, ONNX execution with real weights and multi-host failover await acceptance. |
| Compute | Developer Preview | Instance and approved-image control plane implemented. Jailer, live KVM workloads and concurrency await host acceptance. |
| Edge | In Development | Waft opt-in, Wi-Fi and charging policies with telemetry gating. Android runtime packaging and physical-device acceptance remain open. |

Use Planned for roadmap-only capabilities. Advance status after documenting target hardware, runtime build, immutable model or image identity, exercised route and acceptance outcome. Upstream model availability does not establish CyberFly runtime acceptance.

[Backend acceptance evidence](https://github.com/cyberfly-io/cyberfly-rust-node/blob/25481e5580795a850a6bdf1066e35443cbcaf438/docs/PHASE2_ACCEPTANCE_REPORT.md)
