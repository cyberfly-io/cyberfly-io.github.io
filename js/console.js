(() => {
  const byId = (id) => document.getElementById(id);
  const originInput = byId("console-origin");
  const key = byId("console-key");
  const status = byId("console-status");
  const result = byId("console-result");
  const download = byId("blob-result");
  const panels = [...document.querySelectorAll(".console-panel")];
  let operation, blobUrl;

  function clear() {
    operation?.abort();
    operation = undefined;
    if (blobUrl) URL.revokeObjectURL(blobUrl);
    blobUrl = undefined;
    download.hidden = true;
    download.removeAttribute("href");
    result.hidden = true;
    result.textContent = "";
    status.textContent = "";
  }

  function select() {
    clear();
    const selected = panels.find((panel) => "#" + panel.id === location.hash) || panels[0];
    for (const panel of panels) panel.hidden = panel !== selected;
    for (const link of document.querySelectorAll(".console-layout nav a")) {
      if (link.hash === "#" + selected.id) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
  }
  originInput.addEventListener("input", () => { key.value = ""; clear(); });
  key.addEventListener("input", clear);
  window.addEventListener("hashchange", select);
  select();

  const targets = { models: "/v1/models", compute: "/v1/compute/instances", usage: "/v1/usage" };
  async function run(action) {
    clear();
    const request = new AbortController();
    operation = request;
    const timer = setTimeout(() => request.abort(), 30000);
    try {
      if (!originInput.value.trim()) throw new Error("Configure a gateway origin in Settings first.");
      const origin = new URL(originInput.value.trim());
      const local = ["localhost","127.0.0.1","[::1]"].includes(origin.hostname);
      if ((origin.protocol !== "https:" && !(local && origin.protocol === "http:")) ||
          origin.username || origin.password || origin.search || origin.hash || origin.pathname !== "/") {
        throw new Error("Enter a trusted HTTPS gateway origin or an HTTP loopback origin.");
      }
      let route = targets[action], body;
      const headers = new Headers();
      if (key.value) headers.set("Authorization", "Bearer " + key.value);
      if (action === "databases") {
        const db = byId("database-name").value.trim();
        if (!db) throw new Error("Enter a database namespace.");
        route = "/graphql";
        headers.set("Content-Type", "application/json");
        body = JSON.stringify({query: "query Records($db:String!){getAllJson(dbName:$db){key data publicKey signature}}", variables:{db}});
      } else if (action === "download") {
        const hash = byId("blob-hash").value.trim();
        if (!/^[a-zA-Z0-9]+$/.test(hash)) throw new Error("Enter a content hash.");
        route = "/blobs/" + hash;
      } else if (action === "upload") {
        const file = byId("blob-file").files[0];
        if (!file) throw new Error("Choose a file.");
        route = "/blobs/upload";
        body = new FormData();
        body.append("blob", file);
      }
      status.textContent = "Waiting for the gateway…";
      const response = await fetch(new URL(route, origin), {
        method: body ? "POST" : "GET", headers, body, signal: request.signal,
        credentials: "omit", redirect: "error", referrerPolicy: "no-referrer", cache: "no-store"
      });
      if (!response.ok) throw new Error("Gateway returned HTTP " + response.status + ".");
      if (action === "download") {
        const blob = await response.blob();
        if (operation !== request) return;
        blobUrl = URL.createObjectURL(blob);
        download.href = blobUrl;
        download.hidden = false;
      } else {
        const data = await response.json();
        if (operation !== request) return;
        result.textContent = JSON.stringify(data, null, 2);
        result.hidden = false;
        if (data.errors?.length) throw new Error("The gateway returned a GraphQL error. See response below.");
      }
      status.textContent = "Response received at " + new Date().toLocaleTimeString() + ".";
    } catch (error) {
      if (operation === request) status.textContent = error.name === "AbortError" ? "Gateway request timed out." : error.message;
    } finally {
      clearTimeout(timer);
    }
  }
  for (const button of document.querySelectorAll("[data-action]")) {
    button.addEventListener("click", () => run(button.dataset.action));
  }
})();
