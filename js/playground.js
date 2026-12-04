/* CyberFly Developer Playground Client
 * Connects only to an explicit user-provided CyberFly gateway URL.
 * Never hardcodes credentials, never fabricates model outputs in disconnected mode.
 */
(() => {
  const root = document.querySelector("[data-playground]");
  if (!root) return;

  const endpointInput = document.getElementById("pg-endpoint");
  const apiKeyInput = document.getElementById("pg-apikey");
  const connectBtn = document.getElementById("pg-connect-btn");
  const connBadge = document.getElementById("pg-conn-status");
  const connDetail = document.getElementById("pg-conn-detail");

  let activeBaseUrl = "";

  function headers() {
    const h = { "Content-Type": "application/json" };
    const key = apiKeyInput?.value?.trim();
    if (key) {
      h["Authorization"] = `Bearer ${key}`;
    }
    return h;
  }

  function normalizeBaseUrl(raw) {
    return (raw || "").trim().replace(/\/+$/, "");
  }

  function setStatus(kind, label, detail) {
    if (connBadge) {
      connBadge.className = `badge ${kind}`;
      connBadge.textContent = label;
    }
    if (connDetail) {
      connDetail.textContent = detail;
    }
  }

  async function probeGateway() {
    const base = normalizeBaseUrl(endpointInput?.value);
    if (!base) {
      activeBaseUrl = "";
      setStatus("badge-preview", "Preview Mode (Backend Disconnected)", "Enter a CyberFly gateway base URL (for example http://127.0.0.1:8080) to inspect live endpoints.");
      return;
    }

    setStatus("badge-dev", "Checking...", `Querying ${base}/health and ${base}/v1/models`);
    try {
      const res = await fetch(`${base}/v1/models`, { headers: headers() });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status} ${res.statusText}`);
      }
      const data = await res.json();
      activeBaseUrl = base;
      const count = Array.isArray(data?.data) ? data.data.length : Array.isArray(data?.models) ? data.models.length : 0;
      setStatus("badge-available", "Connected", `Live gateway verified at ${base} (${count} model entries returned).`);
    } catch (err) {
      activeBaseUrl = "";
      setStatus("badge-error", "Connection Failed", `Could not reach ${base}/v1/models (${err.message}). Requests remain in local Preview Mode.`);
    }
  }

  if (connectBtn) {
    connectBtn.addEventListener("click", probeGateway);
  }

  // --- Chat ---
  const chatForm = document.getElementById("pg-chat-form");
  const chatOut = document.getElementById("pg-chat-output");
  if (chatForm && chatOut) {
    chatForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const model = document.getElementById("pg-chat-model")?.value || "gemma-4-e4b-it";
      const prompt = document.getElementById("pg-chat-prompt")?.value?.trim() || "";
      const maxTokens = Number(document.getElementById("pg-chat-max-tokens")?.value || 256);

      const payload = {
        model,
        messages: [{ role: "user", content: prompt }],
        max_tokens: maxTokens,
        stream: false,
      };

      if (!activeBaseUrl) {
        chatOut.textContent = [
          "[Preview Mode — No live backend connected]",
          "Connect a live CyberFly node gateway above to execute POST /v1/chat/completions.",
          "",
          "Prepared request payload:",
          JSON.stringify(payload, null, 2),
        ].join("\n");
        return;
      }

      chatOut.textContent = "Sending POST /v1/chat/completions...";
      try {
        const res = await fetch(`${activeBaseUrl}/v1/chat/completions`, {
          method: "POST",
          headers: headers(),
          body: JSON.stringify(payload),
        });
        const text = await res.text();
        chatOut.textContent = `HTTP ${res.status}\n\n${text}`;
      } catch (err) {
        chatOut.textContent = `Request failed: ${err.message}`;
      }
    });
  }

  // --- Embeddings ---
  const embForm = document.getElementById("pg-emb-form");
  const embOut = document.getElementById("pg-emb-output");
  if (embForm && embOut) {
    embForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const input = document.getElementById("pg-emb-input")?.value?.trim() || "";
      const dimensions = Number(document.getElementById("pg-emb-dims")?.value || 768);
      const mode = document.getElementById("pg-emb-mode")?.value || "query";

      const payload = {
        model: "embeddinggemma-2",
        input,
        mode,
        dimensions,
      };

      if (!activeBaseUrl) {
        embOut.textContent = [
          "[Preview Mode — No live backend connected]",
          "Connect a live CyberFly node gateway above to execute POST /v1/embeddings.",
          "",
          "Prepared request payload:",
          JSON.stringify(payload, null, 2),
        ].join("\n");
        return;
      }

      embOut.textContent = "Sending POST /v1/embeddings...";
      try {
        const res = await fetch(`${activeBaseUrl}/v1/embeddings`, {
          method: "POST",
          headers: headers(),
          body: JSON.stringify(payload),
        });
        const text = await res.text();
        embOut.textContent = `HTTP ${res.status}\n\n${text}`;
      } catch (err) {
        embOut.textContent = `Request failed: ${err.message}`;
      }
    });
  }

  // --- OCR ---
  const ocrForm = document.getElementById("pg-ocr-form");
  const ocrFile = document.getElementById("pg-ocr-file");
  const ocrOut = document.getElementById("pg-ocr-output");
  const ocrCanvas = document.getElementById("pg-ocr-canvas");
  let ocrBase64 = "";
  let ocrMime = "image/png";
  let ocrImageObj = null;

  if (ocrFile) {
    ocrFile.addEventListener("change", () => {
      const file = ocrFile.files?.[0];
      if (!file) return;
      ocrMime = file.type || "image/png";
      const reader = new FileReader();
      reader.onload = () => {
        const result = String(reader.result || "");
        const comma = result.indexOf(",");
        ocrBase64 = comma >= 0 ? result.slice(comma + 1) : result;

        if (file.type.startsWith("image/") && ocrCanvas) {
          const img = new Image();
          img.onload = () => {
            ocrImageObj = img;
            const ctx = ocrCanvas.getContext("2d");
            const scale = Math.min(1, 560 / img.width);
            ocrCanvas.width = Math.round(img.width * scale);
            ocrCanvas.height = Math.round(img.height * scale);
            ctx.drawImage(img, 0, 0, ocrCanvas.width, ocrCanvas.height);
          };
          img.src = result;
        }
      };
      reader.readAsDataURL(file);
    });
  }

  function drawOcrBoxes(boxes) {
    if (!ocrCanvas || !ocrImageObj || !Array.isArray(boxes)) return;
    const ctx = ocrCanvas.getContext("2d");
    const scaleX = ocrCanvas.width / ocrImageObj.width;
    const scaleY = ocrCanvas.height / ocrImageObj.height;
    ctx.drawImage(ocrImageObj, 0, 0, ocrCanvas.width, ocrCanvas.height);
    ctx.strokeStyle = "#65E4CB";
    ctx.lineWidth = 2;
    boxes.forEach((b) => {
      const pts = b?.bbox || b?.box || b?.polygon;
      if (Array.isArray(pts) && pts.length === 4 && typeof pts[0] === "number") {
        const [x, y, w, h] = pts;
        ctx.strokeRect(x * scaleX, y * scaleY, w * scaleX, h * scaleY);
      }
    });
  }

  if (ocrForm && ocrOut) {
    ocrForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const model = document.getElementById("pg-ocr-model")?.value || "pp-ocrv5-6-ncnn";
      const profile = document.getElementById("pg-ocr-profile")?.value || "v6_small";
      const language = document.getElementById("pg-ocr-lang")?.value || "ta";

      const payload = {
        model,
        profile,
        language,
        mime_type: ocrMime,
        data_base64: ocrBase64 ? `<base64:${ocrBase64.length} chars>` : "<select an image or PDF file>",
      };

      if (!activeBaseUrl) {
        ocrOut.textContent = [
          "[Preview Mode — No live backend connected]",
          "Connect a live CyberFly node gateway above to execute POST /v1/ocr.",
          "",
          "Prepared request payload summary:",
          JSON.stringify(payload, null, 2),
        ].join("\n");
        return;
      }

      if (!ocrBase64) {
        ocrOut.textContent = "Please choose an image or PDF file first.";
        return;
      }

      ocrOut.textContent = "Sending POST /v1/ocr...";
      try {
        const res = await fetch(`${activeBaseUrl}/v1/ocr`, {
          method: "POST",
          headers: headers(),
          body: JSON.stringify({
            model,
            profile,
            language,
            mime_type: ocrMime,
            data_base64: ocrBase64,
          }),
        });
        const data = await res.json();
        ocrOut.textContent = JSON.stringify(data, null, 2);
        if (Array.isArray(data?.regions)) {
          drawOcrBoxes(data.regions);
        }
      } catch (err) {
        ocrOut.textContent = `Request failed: ${err.message}`;
      }
    });
  }

  // --- TTS ---
  const ttsForm = document.getElementById("pg-tts-form");
  const ttsOut = document.getElementById("pg-tts-output");
  const ttsAudio = document.getElementById("pg-tts-audio");
  const ttsDownload = document.getElementById("pg-tts-download");
  let lastAudioUrl = null;

  if (ttsForm && ttsOut) {
    ttsForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const model = document.getElementById("pg-tts-model")?.value || "supertonic-3";
      const input = document.getElementById("pg-tts-input")?.value?.trim() || "";
      const voice = document.getElementById("pg-tts-voice")?.value || "M1";
      const language = document.getElementById("pg-tts-lang")?.value || "auto";
      const speed = Number(document.getElementById("pg-tts-speed")?.value || 1.0);

      const payload = {
        model,
        input,
        voice,
        language,
        speed,
        response_format: "wav",
      };

      if (!activeBaseUrl) {
        ttsOut.textContent = [
          "[Preview Mode — No live backend connected]",
          "Connect a live CyberFly node gateway above to execute POST /v1/audio/speech.",
          "",
          "Prepared request payload:",
          JSON.stringify(payload, null, 2),
        ].join("\n");
        return;
      }

      ttsOut.textContent = "Sending POST /v1/audio/speech...";
      try {
        const res = await fetch(`${activeBaseUrl}/v1/audio/speech`, {
          method: "POST",
          headers: headers(),
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          const msg = await res.text();
          ttsOut.textContent = `HTTP ${res.status}\n${msg}`;
          return;
        }
        const blob = await res.blob();
        if (lastAudioUrl) URL.revokeObjectURL(lastAudioUrl);
        lastAudioUrl = URL.createObjectURL(blob);
        if (ttsAudio) {
          ttsAudio.src = lastAudioUrl;
          ttsAudio.hidden = false;
        }
        if (ttsDownload) {
          ttsDownload.href = lastAudioUrl;
          ttsDownload.hidden = false;
        }
        ttsOut.textContent = `Received WAV audio (${blob.size} bytes).`;
      } catch (err) {
        ttsOut.textContent = `Request failed: ${err.message}`;
      }
    });
  }
})();
