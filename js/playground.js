(() => {
  const el = (name) => document.getElementById("pg-" + name);
  const value = (name) => el(name).value.trim();
  const gateway = window.CyberFlyGateway;
  let base = "",
    history = [],
    activeChat = null,
    revision = 0,
    audioUrl = null;
  const pending = new Set();
  const status = (label, detail) => {
    el("conn-status").textContent = label;
    el("conn-detail").textContent = detail;
  };
  const preview = (route, payload) =>
    "Developer preview · prepared locally\nPOST " +
    route +
    "\n\n" +
    JSON.stringify(payload, null, 2);
  function clearAudio() {
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    audioUrl = null;
    el("tts-audio").pause();
    el("tts-audio").removeAttribute("src");
    el("tts-audio").hidden = true;
    el("tts-download").removeAttribute("href");
    el("tts-download").hidden = true;
  }
  function clearHistory() {
    if (activeChat) activeChat.controller.abort();
    history = [];
    el("chat-history").replaceChildren();
    el("chat-output").textContent = "Conversation cleared.";
  }
  function disconnect() {
    for (const controller of pending) controller.abort();
    revision++;
    base = "";
    clearHistory();
    clearAudio();
    for (const name of ["emb", "tts", "ocr"])
      el(name + "-output").textContent = "Ready to prepare a request.";
    status(
      "Developer Preview",
      "Connect your own gateway to run requests. Offline submissions display the request payload.",
    );
  }
  el("endpoint").addEventListener("input", disconnect);
  el("apikey").addEventListener("input", disconnect);
  el("connect-btn").addEventListener("click", async () => {
    disconnect();
    const token = revision;
    try {
      const address = gateway.base(value("endpoint"));
      status("Checking gateway", "Reading the model registry…");
      const res = await gateway.request(address, value("apikey"), "/v1/models");
      const { data } = await res.json();
      if (!Array.isArray(data))
        throw new Error("Invalid model registry response.");
      if (token !== revision) return;
      base = address;
      status(
        "Connected",
        "Verified " +
          address +
          " · " +
          data.length +
          " registry entries. Model execution depends on worker availability.",
      );
    } catch (error) {
      if (token === revision)
        status(
          "Connection failed",
          error.message + " Requests remain in developer preview.",
        );
    }
  });

  function bind(name, run) {
    const form = el(name + "-form"),
      out = el(name + "-output");
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const button = form.querySelector('[type="submit"]');
      if (button.disabled) return;
      const controller = new AbortController();
      const token = revision;
      pending.add(controller);
      button.disabled = true;
      const signal = AbortSignal.any([
        controller.signal,
        AbortSignal.timeout(120000),
      ]);
      const request = (route, payload, headers) =>
        gateway.request(base, value("apikey"), route, {
          method: "POST",
          body: JSON.stringify(payload),
          headers,
          signal,
        });
      try {
        await run(out, request, controller, signal);
      } catch (error) {
        if (token === revision && !controller.signal.aborted)
          out.textContent = "Request failed · " + error.message;
      } finally {
        button.disabled = false;
        pending.delete(controller);
      }
    });
  }

  bind("chat", async (out, request, controller, signal) => {
    const prompt = value("chat-prompt");
    if (!prompt) throw new Error("Enter a message.");
    const message = { role: "user", content: prompt };
    const payload = {
      model: value("chat-model"),
      messages: [...history, message],
      max_tokens: Number(value("chat-max-tokens")),
      temperature: Number(value("chat-temperature")),
      stream: true,
    };
    const route = "/v1/chat/completions";
    if (!base) {
      out.textContent = preview(route, payload);
      return;
    }
    const id = crypto.randomUUID();
    activeChat = { id, controller };
    el("chat-stop").disabled = false;
    let text = "",
      done = false;
    try {
      out.textContent = "Waiting for the worker…";
      const response = await request(route, payload, { "X-Request-Id": id });
      if (!response.headers.get("content-type")?.includes("text/event-stream"))
        throw new Error("Gateway did not return an event stream.");
      const reader = response.body
        .pipeThrough(new TextDecoderStream())
        .getReader();
      let buffer = "";
      while (!done) {
        const chunk = await reader.read();
        if (chunk.done) break;
        buffer += chunk.value;
        let end;
        while ((end = buffer.indexOf("\n")) !== -1) {
          const line = buffer.slice(0, end).trimEnd();
          buffer = buffer.slice(end + 1);
          if (!line.startsWith("data:")) continue;
          const data = line.slice(5).trim();
          if (data === "[DONE]") {
            done = true;
            break;
          }
          const event = JSON.parse(data);
          if (event.error)
            throw new Error(
              typeof event.error === "string"
                ? event.error
                : event.error.message,
            );
          text += event.choices?.[0]?.delta?.content || "";
          if (text) out.textContent = text;
        }
      }
      if (!done) throw new Error("Stream closed before completion.");
      if (signal.aborted) return;
      history.push(message, { role: "assistant", content: text });
      const entry = document.createElement("li");
      entry.textContent = prompt + " — " + text;
      el("chat-history").append(entry);
      el("chat-prompt").value = "";
    } finally {
      activeChat = null;
      el("chat-stop").disabled = true;
    }
  });
  el("chat-stop").addEventListener("click", () => {
    if (!activeChat) return;
    const { id, controller } = activeChat;
    controller.abort();
    el("chat-output").textContent = "Generation stopped.";
    gateway
      .request(
        base,
        value("apikey"),
        "/v1/requests/" + encodeURIComponent(id) + "/cancel",
        { method: "POST" },
      )
      .catch(() => {});
  });
  el("chat-reset").addEventListener("click", clearHistory);
  el("chat-model").addEventListener("change", clearHistory);

  bind("emb", async (out, request) => {
    const source = value("emb-input"),
      comparison = value("emb-compare");
    if (!source) throw new Error("Enter source text.");
    const payload = {
      model: value("emb-model"),
      input: comparison ? [source, comparison] : source,
      mode: value("emb-mode"),
      dimensions: Number(value("emb-dims")),
    };
    const route = "/v1/embeddings";
    if (!base) {
      out.textContent = preview(route, payload);
      return;
    }
    out.textContent = "Generating vectors…";
    const data = await (await request(route, payload)).json();
    let result = "";
    if (comparison) {
      const [a, b] = data.data.map((item) => item.embedding);
      if (!a?.length || a.length !== b?.length)
        throw new Error("Gateway returned incompatible vectors.");
      const dot = (x, y) => x.reduce((sum, n, i) => sum + n * y[i], 0);
      const norm = Math.sqrt(dot(a, a) * dot(b, b));
      result =
        (norm
          ? "Cosine similarity: " + (dot(a, b) / norm).toFixed(6)
          : "Cosine similarity unavailable for a zero vector.") + "\n\n";
    }
    out.textContent = result + JSON.stringify(data, null, 2);
  });

  function readFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () =>
        reject(new Error("Unable to read the selected file."));
      reader.readAsDataURL(file);
    });
  }
  el("ocr-file").addEventListener("change", () => {
    el("ocr-canvas").hidden = true;
    el("ocr-output").textContent = "Ready to inspect the selected file.";
  });
  bind("ocr", async (out, request, controller, signal) => {
    const file = el("ocr-file").files[0];
    if (!file) throw new Error("Select an image or PDF.");
    if (file.size > 32 * 1024 * 1024)
      throw new Error("Select a file under 32 MiB.");
    const url = await readFile(file);
    if (signal.aborted) return;
    const route = "/v1/ocr",
      payload = {
        model: value("ocr-model"),
        language: value("ocr-lang"),
        profile: value("ocr-profile"),
        mime_type: file.type,
        data_base64: url.split(",")[1],
      };
    if (!base) {
      out.textContent = preview(route, {
        ...payload,
        data_base64: "<" + file.size + " uploaded bytes>",
      });
      return;
    }
    out.textContent = "Recognizing document…";
    const data = await (await request(route, payload)).json();
    if (el("ocr-file").files[0] !== file || signal.aborted) return;
    out.textContent =
      (data.text || "No text detected.") +
      "\n\n" +
      JSON.stringify(data, null, 2);
    if (!file.type.startsWith("image/")) return;
    const image = new Image();
    image.src = url;
    await image.decode();
    if (el("ocr-file").files[0] !== file || signal.aborted) return;
    const canvas = el("ocr-canvas"),
      ctx = canvas.getContext("2d");
    const scale = Math.min(1, 850 / image.width);
    canvas.width = Math.round(image.width * scale);
    canvas.height = Math.round(image.height * scale);
    canvas.hidden = false;
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#00cba5";
    ctx.lineWidth = 2;
    for (const line of data.lines?.lines || []) {
      if (line.box_points?.length !== 4) continue;
      ctx.beginPath();
      line.box_points.forEach(({ x, y }, i) =>
        i ? ctx.lineTo(x * scale, y * scale) : ctx.moveTo(x * scale, y * scale),
      );
      ctx.closePath();
      ctx.stroke();
    }
  });

  const voiceProfiles = {
    "mithi-tiny": {
      voices: ["satvik", "charvi"],
      languages: "en hi bn gu kn ml mr or pa ta te",
    },
    "supertonic-3": {
      voices: ["M1", "M2", "M3", "M4", "M5", "F1", "F2", "F3", "F4", "F5"],
      languages:
        "auto en ko ja ar bg cs da de el es et fi fr hi hr hu id it lt lv nl pl pt ro ru sk sl sv tr uk vi",
    },
  };
  function selectSpeech() {
    const profile = voiceProfiles[value("tts-model")];
    el("tts-voice").replaceChildren(
      ...profile.voices.map((v) => new Option(v, v)),
    );
    el("tts-lang").replaceChildren(
      ...profile.languages.split(" ").map((v) => new Option(v, v)),
    );
    clearAudio();
  }
  el("tts-model").addEventListener("change", selectSpeech);
  selectSpeech();
  bind("tts", async (out, request) => {
    clearAudio();
    const payload = {
      model: value("tts-model"),
      input: value("tts-input"),
      language: value("tts-lang"),
      voice: value("tts-voice"),
      speed: Number(value("tts-speed")),
      response_format: "wav",
    };
    if (!payload.input) throw new Error("Enter text to synthesize.");
    const route = "/v1/audio/speech";
    if (!base) {
      out.textContent = preview(route, payload);
      return;
    }
    out.textContent = "Synthesizing audio…";
    const res = await request(route, payload);
    if (!/audio\//i.test(res.headers.get("content-type") || ""))
      throw new Error("Expected an audio response.");
    const blob = await res.blob();
    audioUrl = URL.createObjectURL(blob);
    el("tts-audio").src = audioUrl;
    el("tts-audio").hidden = false;
    el("tts-download").href = audioUrl;
    el("tts-download").hidden = false;
    out.textContent = "Received " + blob.size + " bytes of WAV audio.";
  });
})();
