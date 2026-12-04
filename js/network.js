(() => {
  const get = (id) => document.getElementById("net-" + id);
  const missing = "Telemetry unavailable.";
  const gateway = window.CyberFlyGateway;
  let snapshot = null,
    peers = null,
    page = 0,
    revision = 0;
  const perPage = 10;
  const gib = (value) =>
    Number.isFinite(value) ? (value / 2 ** 30).toFixed(2) + " GiB" : missing;
  const numeric = (n) => (Number.isFinite(n) ? String(n) : missing);
  const date = (n) =>
    Number.isFinite(n) ? new Date(n).toLocaleString() : missing;
  function table() {
    const filter = get("filter").value.trim().toLowerCase();
    const visible = (peers || [])
      .map((peer) => [
        peer.node_id,
        peer.platform,
        (peer.models || []).map((m) => m.model_id).join(", ") ||
          "None advertised",
        Number.isFinite(peer.free_inference_slots)
          ? peer.free_inference_slots +
            " inference / " +
            numeric(peer.free_vm_slots) +
            " VM"
          : missing,
        date(peer.timestamp_ms),
      ])
      .filter((row) => row.join(" ").toLowerCase().includes(filter));
    get("nodes-tbody").replaceChildren();
    for (const row of visible.slice(page * perPage, (page + 1) * perPage)) {
      const tr = get("nodes-tbody").insertRow();
      for (const cell of row) tr.insertCell().textContent = cell ?? missing;
    }
    if (!visible.length) {
      const cell = get("nodes-tbody").insertRow().insertCell();
      cell.colSpan = 5;
      cell.textContent =
        peers === null
          ? missing
          : filter
            ? "No peers match your filter."
            : "This gateway reported no peer advertisements.";
    }
    get("prev").disabled = page === 0;
    get("next").disabled = (page + 1) * perPage >= visible.length;
    get("page").textContent = visible.length
      ? "Page " + (page + 1) + " of " + Math.ceil(visible.length / perPage)
      : "";
  }
  function metrics() {
    const { health, nodes, capacity, models, resilience, requests } =
      snapshot || {};
    const hw = capacity?.hardware,
      adm = capacity?.admission,
      g = resilience?.data?.getNetworkResilienceSummary;
    peers = Array.isArray(nodes?.nodes) ? nodes.nodes : null;
    const rows = [
      ["Health probe", health === "OK" ? "OK" : missing],
      ["Advertised peers", numeric(peers?.length)],
      ["Free inference slots", numeric(adm?.free_inference_slots)],
      [
        "Loaded model profiles",
        Array.isArray(models?.data)
          ? numeric(models.data.filter((m) => m.loaded === true).length)
          : missing,
      ],
      ["Logical CPU cores", numeric(hw?.cpu?.logical_cores)],
      ["Free admission memory", gib(adm?.free_ram_bytes)],
      [
        "Detected GPUs",
        Array.isArray(hw?.gpus)
          ? hw.gpus.map((gpu) => gpu.name).join(", ") || "None reported"
          : missing,
      ],
      ["Free disk", gib(hw?.disk_free_bytes)],
      ["Tracked VM instances", numeric(capacity?.active_vms)],
      ["Runtime requests", numeric(requests)],
      ["Average peer reliability", numeric(g?.reputation?.avgReliability)],
      ["Open circuit breakers", numeric(g?.circuitBreaker?.open)],
      [
        "Uploaded / downloaded",
        g?.bandwidth
          ? gib(g.bandwidth.totalUploaded) +
            " / " +
            gib(g.bandwidth.totalDownloaded)
          : missing,
      ],
    ];
    get("metrics").replaceChildren();
    rows.forEach(([label, value]) => {
      const article = document.createElement("div"),
        dt = document.createElement("dt"),
        dd = document.createElement("dd");
      article.className = "card";
      dt.className = "field-label";
      dt.textContent = label;
      dd.textContent = value;
      dd.style.margin = "0";
      article.append(dt, dd);
      get("metrics").append(article);
    });
    const meter = get("ram-meter");
    meter.hidden = !(
      Number.isFinite(hw?.available_ram_bytes) && hw.total_ram_bytes > 0
    );
    if (!meter.hidden) {
      meter.max = hw.total_ram_bytes;
      meter.value = hw.available_ram_bytes;
      meter.textContent = gib(hw.available_ram_bytes);
    }
    get("ram-text").textContent = meter.hidden
      ? missing
      : gib(hw.available_ram_bytes) + " of " + gib(hw.total_ram_bytes);
    table();
  }
  function clear() {
    revision++;
    snapshot = null;
    page = 0;
    get("updated").textContent = "";
    metrics();
    get("state-banner").textContent = missing;
    get("refresh-btn").disabled = false;
  }
  async function refresh() {
    clear();
    const id = revision,
      key = get("apikey").value.trim();
    let base;
    try {
      base = gateway.base(get("endpoint").value);
    } catch (err) {
      get("state-banner").textContent = "Enter a valid gateway. " + err.message;
      return;
    }
    get("refresh-btn").disabled = true;
    get("state-banner").textContent = "Loading gateway telemetry…";
    const request = (path, options) =>
      gateway.request(base, key, path, options);
    const query =
      "{ getNetworkResilienceSummary { reputation { avgReliability } circuitBreaker { open } bandwidth { totalUploaded totalDownloaded } } }";
    const results = await Promise.allSettled([
      request("/health")
        .then((r) => r.text())
        .then((s) => s.trim()),
      ...["/v1/nodes", "/v1/capacity", "/v1/models"].map((path) =>
        request(path).then((r) => r.json()),
      ),
      request("/graphql", {
        method: "POST",
        body: JSON.stringify({ query }),
      }).then((r) => r.json()),
      request("/metrics")
        .then((r) => r.text())
        .then((text) => {
          const match = text.match(
            /^cyberfly_runtime_requests_total\s+([\d.eE+-]+)$/m,
          );
          return match ? Number(match[1]) : undefined;
        }),
    ]);
    if (id !== revision) return;
    const [health, nodes, capacity, models, resilience, requests] = results.map(
      (r) => (r.status === "fulfilled" ? r.value : null),
    );
    snapshot = { health, nodes, capacity, models, resilience, requests };
    metrics();
    const found =
      health === "OK" ||
      peers !== null ||
      capacity?.admission ||
      Array.isArray(models?.data) ||
      resilience?.data?.getNetworkResilienceSummary ||
      Number.isFinite(requests);
    get("state-banner").textContent = found
      ? "Gateway snapshot received. Missing readings are labeled individually."
      : missing +
        " Check the gateway URL, credentials and browser access policy.";
    get("updated").textContent = found
      ? "Last updated " + new Date().toLocaleString()
      : "";
    get("refresh-btn").disabled = false;
  }
  get("refresh-btn").addEventListener("click", refresh);
  get("endpoint").addEventListener("input", clear);
  get("apikey").addEventListener("input", clear);
  get("filter").addEventListener("input", () => {
    page = 0;
    table();
  });
  get("next").addEventListener("click", () => {
    page++;
    table();
  });
  get("prev").addEventListener("click", () => {
    page--;
    table();
  });
  clear();
})();
