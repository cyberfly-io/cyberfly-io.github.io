/* Credentials stay in the current page and travel only to the selected gateway. */
window.CyberFlyGateway = {
  base(value) {
    const url = new URL(value.trim());
    const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
    if (
      url.username ||
      url.password ||
      url.hash ||
      url.search ||
      (url.protocol !== "https:" && !(local && url.protocol === "http:"))
    ) {
      throw new Error(
        "Use HTTPS or a loopback HTTP address, without credentials, query or fragment.",
      );
    }
    return url.href.replace(/\/+$/, "");
  },
  async request(base, key, route, options = {}) {
    const headers = new Headers(options.headers);
    if (key) headers.set("Authorization", "Bearer " + key);
    if (options.body) headers.set("Content-Type", "application/json");
    const result = await fetch(base + route, {
      ...options,
      headers,
      credentials: "omit",
      redirect: "error",
      cache: "no-store",
      referrerPolicy: "no-referrer",
      signal: options.signal || AbortSignal.timeout(30000),
    });
    if (!result.ok) {
      const body = await result.text();
      throw new Error(
        "HTTP " + result.status + (body ? " · " + body.slice(0, 400) : ""),
      );
    }
    return result;
  },
};
