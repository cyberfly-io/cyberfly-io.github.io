/* CyberFly Architectural Topology Schematic (Canvas, reduced-motion aware)
 * Explicitly renders a logical architecture diagram — NOT live telemetry.
 */
(() => {
  const canvas = document.querySelector("[data-topology-canvas]");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const NODES = [
    { id: "gw", label: "Gateway / Scheduler", x: 0.5, y: 0.22, kind: "gateway", r: 10 },
    { id: "llm", label: "LLM Worker (llama.cpp)", x: 0.2, y: 0.52, kind: "compute", r: 9 },
    { id: "ocr", label: "OCR / TTS (NCNN + ONNX)", x: 0.8, y: 0.52, kind: "compute", r: 9 },
    { id: "vm", label: "Firecracker MicroVM", x: 0.35, y: 0.78, kind: "vm", r: 8 },
    { id: "blob", label: "Iroh Blob Storage", x: 0.65, y: 0.78, kind: "storage", r: 8 },
    { id: "edge", label: "Mobile Edge (Opt-in)", x: 0.5, y: 0.52, kind: "edge", r: 7 },
  ];

  const LINKS = [
    [0, 1],
    [0, 2],
    [0, 3],
    [0, 4],
    [0, 5],
    [1, 4],
    [2, 4],
    [3, 4],
  ];

  let width = 0;
  let height = 0;
  let dpr = 1;
  let tick = 0;
  let rafId = null;

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(300, Math.floor(rect.width));
    height = Math.max(200, Math.floor(rect.height));
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    // Subtle grid dots
    ctx.fillStyle = "rgba(148, 163, 184, 0.14)";
    for (let gx = 24; gx < width; gx += 32) {
      for (let gy = 24; gy < height; gy += 32) {
        ctx.fillRect(gx, gy, 1.5, 1.5);
      }
    }

    // QUIC / Iroh links
    LINKS.forEach(([aIdx, bIdx], linkIdx) => {
      const a = NODES[aIdx];
      const b = NODES[bIdx];
      const ax = a.x * width;
      const ay = a.y * height;
      const bx = b.x * width;
      const by = b.y * height;

      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.strokeStyle = "rgba(101, 228, 203, 0.25)";
      ctx.lineWidth = 1.4;
      ctx.stroke();

      if (!reducedMotion) {
        const progress = ((tick * 0.006 + linkIdx * 0.17) % 1);
        const px = ax + (bx - ax) * progress;
        const py = ay + (by - ay) * progress;
        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = "#65E4CB";
        ctx.fill();
      }
    });

    // Nodes
    NODES.forEach((node) => {
      const nx = node.x * width;
      const ny = node.y * height;

      // Halo
      ctx.beginPath();
      ctx.arc(nx, ny, node.r + 7, 0, Math.PI * 2);
      ctx.fillStyle = node.kind === "gateway" ? "rgba(101, 228, 203, 0.18)" : "rgba(101, 228, 203, 0.08)";
      ctx.fill();

      // Core circle
      ctx.beginPath();
      ctx.arc(nx, ny, node.r, 0, Math.PI * 2);
      ctx.fillStyle = node.kind === "gateway" ? "#65E4CB" : "#111C2C";
      ctx.fill();
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = "#65E4CB";
      ctx.stroke();

      // Label pill
      ctx.font = '500 11px "JetBrains Mono", monospace';
      ctx.textAlign = "center";
      ctx.fillStyle = "#E2E8F0";
      ctx.fillText(node.label, nx, ny + node.r + 17);
    });

    if (!reducedMotion) {
      tick += 1;
      rafId = requestAnimationFrame(draw);
    }
  }

  resize();
  draw();

  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(() => {
      resize();
      if (reducedMotion) draw();
    }).observe(canvas.parentElement);
  }
})();
