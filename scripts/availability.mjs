export const availability = {
  ai: {
    status: "Developer Preview",
    detail:
      "Gateway routing and request handling passed local tests. Linux native workers and execution with live model weights await acceptance.",
  },
  compute: {
    status: "Developer Preview",
    detail:
      "Provisioning, leases and approved image selection are implemented. Live multi-VM execution on Linux KVM awaits acceptance.",
  },
  database: {
    status: "Available",
    detail:
      "GraphQL data operations, Sled persistence and peer synchronization are available in the self-hosted node.",
  },
  storage: {
    status: "Available",
    detail:
      "The self-hosted node can import, address and transfer blobs. Retention depends on the peers holding the content.",
  },
  edge: {
    status: "In Development",
    detail:
      "Waft implements opt-in scheduling policies. Native mobile integration and physical-device acceptance are pending.",
  },
};
