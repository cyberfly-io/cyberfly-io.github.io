for (const panel of document.querySelectorAll("[data-public-status]")) {
  const button = panel.querySelector("[data-read-public]");
  const result = panel.querySelector("[data-public-result]");
  button.addEventListener("click", async () => {
    button.disabled = true;
    result.textContent = "Reading the public node…";
    try {
      const response = await fetch("https://node.cyberfly.io/graphql", {
        method: "POST",
        credentials: "omit",
        redirect: "error",
        cache: "no-store",
        referrerPolicy: "no-referrer",
        signal: AbortSignal.timeout(12000),
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query:
            "{ getNetworkResilienceSummary { reputation { avgReliability } circuitBreaker { open } bandwidth { totalUploaded totalDownloaded } } }",
        }),
      });
      if (!response.ok) throw new Error();
      const data = (await response.json()).data?.getNetworkResilienceSummary;
      const values = [
        data?.circuitBreaker?.open,
        data?.reputation?.avgReliability,
        data?.bandwidth?.totalUploaded,
        data?.bandwidth?.totalDownloaded,
      ];
      if (!values.every(Number.isFinite)) throw new Error();
      result.textContent =
        "Open circuit breakers: " +
        values[0] +
        " · Average peer reliability: " +
        values[1] +
        " · Bytes uploaded: " +
        values[2].toLocaleString() +
        " · Bytes downloaded: " +
        values[3].toLocaleString() +
        ". Last updated " +
        new Date().toLocaleString() +
        ".";
    } catch {
      result.textContent = "Telemetry unavailable.";
    } finally {
      button.disabled = false;
    }
  });
}
