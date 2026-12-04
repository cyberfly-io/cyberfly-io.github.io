/* CyberFly Live Network & Status Explorer
 * Displays "Data unavailable" when no live node API is configured or reachable.
 * Never fabricates telemetry numbers.
 */
(() => {
  const root = document.querySelector("[data-network-explorer]");
  if (!root) return;

  const endpointInput = document.getElementById("net-endpoint");
  const refreshBtn = document.getElementById("net-refresh-btn");
  const stateBanner = document.getElementById("net-state-banner");

  const elHealth = document.getElementById("net-val-health");
  const elNodes = document.getElementById("net-val-nodes");
  const elCapacity = document.getElementById("net-val-capacity");
  const elModels = document.getElementById("net-val-models");
  const tableBody = document.getElementById("net-nodes-tbody");

  function setUnavailable(message) {
    if (stateBanner) {
      stateBanner.className = "callout";
      stateBanner.textContent =
        message ||
        "Data unavailable — no live CyberFly gateway is connected. Enter a gateway URL above to inspect real node telemetry.";
    }
    if (elHealth) elHealth.textContent = "Data unavailable";
    if (elNodes) elNodes.textContent = "Data unavailable";
    if (elCapacity) elCapacity.textContent = "Data unavailable";
    if (elModels) elModels.textContent = "Data unavailable";
    if (tableBody) {
      tableBody.innerHTML =
        '<tr><td colspan="5" class="text-secondary">Data unavailable — connect a reachable CyberFly node gateway to list discovered peers.</td></tr>';
    }
  }

  async function fetchJson(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  }

  async function refresh() {
    const base = (endpointInput?.value || "").trim().replace(/\/+$/, "");
    if (!base) {
      setUnavailable();
      return;
    }

    if (stateBanner) {
      stateBanner.className = "callout";
      stateBanner.textContent = `Loading telemetry from ${base}...`;
    }
    if (elHealth) elHealth.textContent = "Loading...";
    if (elNodes) elNodes.textContent = "Loading...";
    if (elCapacity) elCapacity.textContent = "Loading...";
    if (elModels) elModels.textContent = "Loading...";

    try {
      const [healthRes, nodesRes, capRes, modelsRes] = await Promise.allSettled([
        fetchJson(`${base}/health`),
        fetchJson(`${base}/v1/nodes`),
        fetchJson(`${base}/v1/capacity`),
        fetchJson(`${base}/v1/models`),
      ]);

      if (healthRes.status === "fulfilled") {
        elHealth.textContent = healthRes.value?.status || "ok";
      } else {
        elHealth.textContent = "Unreachable";
      }

      if (nodesRes.status === "fulfilled") {
        const nodes = Array.isArray(nodesRes.value)
          ? nodesRes.value
          : Array.isArray(nodesRes.value?.nodes)
            ? nodesRes.value.nodes
            : [];
        elNodes.textContent = String(nodes.length);
        if (tableBody) {
          if (!nodes.length) {
            tableBody.innerHTML =
              '<tr><td colspan="5" class="text-secondary">Connected gateway reported 0 peer descriptors.</td></tr>';
          } else {
            tableBody.innerHTML = "";
            nodes.forEach((n) => {
              const tr = document.createElement("tr");
              const cells = [
                n.node_id || n.peer_id || "unknown",
                n.role || "node",
                Array.isArray(n.capabilities) ? n.capabilities.join(", ") : "—",
                n.status || "reported",
                n.last_seen || "—",
              ];
              cells.forEach((text) => {
                const td = document.createElement("td");
                td.textContent = String(text);
                tr.appendChild(td);
              });
              tableBody.appendChild(tr);
            });
          }
        }
      } else {
        elNodes.textContent = "Unavailable (auth or route)";
      }

      if (capRes.status === "fulfilled") {
        const cap = capRes.value || {};
        elCapacity.textContent =
          cap.active_slots !== undefined
            ? `${cap.active_slots} active / ${cap.max_slots ?? "?"} max`
            : "Reported";
      } else {
        elCapacity.textContent = "Unavailable";
      }

      if (modelsRes.status === "fulfilled") {
        const models = modelsRes.value?.data || modelsRes.value?.models || [];
        elModels.textContent = `${models.length} listed`;
      } else {
        elModels.textContent = "Unavailable";
      }

      if (stateBanner) {
        stateBanner.className = "callout";
        stateBanner.textContent = `Fetched live responses from ${base}. Unreachable or auth-gated endpoints remain explicitly marked.`;
      }
    } catch (err) {
      setUnavailable(`Connection error contacting ${base}: ${err.message}`);
    }
  }

  if (refreshBtn) {
    refreshBtn.addEventListener("click", refresh);
  }

  setUnavailable();
})();
