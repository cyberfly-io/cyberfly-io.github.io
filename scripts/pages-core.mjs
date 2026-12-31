import { publicStatus, publicStatusScript } from "./public-status.mjs";
import { renderPage, escapeHtml } from "./render-site.mjs";
import { availability } from "./availability.mjs";
import { mesh, illustration } from "./diagrams.mjs";

const repo = "https://github.com/cyberfly-io/cyberfly-rust-node";
const nodeReleases = repo + "/releases";
const waftRepo = "https://github.com/cyberfly-io/cyberfly-waft";
const waftReleases = waftRepo + "/releases";
const dockerHub = "https://hub.docker.com/r/cyberfly/cyberfly_node";
const docs = repo + "/blob/feat/decentralized-compute-ai-inference/docs/";
const products = {
  ai: [
    "AI",
    "Unified inference infrastructure for language models, embeddings, document intelligence and multilingual speech.",
    "One API. Multiple models. Distributed infrastructure.",
  ],
  compute: [
    "Compute",
    "Isolated computing environments powered by independent infrastructure.",
    "Isolated compute. Independent infrastructure.",
  ],
  database: [
    "Database",
    "Distributed application data with flexible data structures, filtering and synchronization.",
    "Application data, distributed by design.",
  ],
  storage: [
    "Storage",
    "Content-addressed peer-to-peer file and blob storage.",
    "Store once. Share across the network.",
  ],
};
const section = (label, heading, body, anchor = "") =>
  `<section class="cloud-section" ${anchor ? 'id="' + anchor + '"' : ""}><div class="container"><p class="section-eyebrow">${label}</p><h2>${heading}</h2>${body}</div></section>`;
const link = (url, label) => `<a href="${url}">${label}</a>`;
const button = (url, label, primary = false) =>
  `<a class="btn btn-${primary ? "primary" : "secondary"}" href="${url}">${label}</a>`;
const rows = (items) =>
  `<dl class="spec-list">${items.map(([name, value]) => `<div><dt>${name}</dt><dd>${value}</dd></div>`).join("")}</dl>`;
const examples = {
  cURL: 'curl --fail-with-body "$GATEWAY/v1/models" -H "Authorization: Bearer $API_KEY"',
  Python:
    'import os, requests\n\nresponse = requests.get(os.environ["GATEWAY"] + "/v1/models",\n    headers={"Authorization": "Bearer " + os.environ["API_KEY"]}, timeout=15)\nresponse.raise_for_status()\nprint(response.json())',
  JavaScript:
    'const response = await fetch(process.env.GATEWAY + "/v1/models", {\n  headers: { Authorization: "Bearer " + process.env.API_KEY }\n});\nif (!response.ok) throw new Error(String(response.status));\nconsole.log(await response.json());',
};
function exampleTabs() {
  const tabs = Object.keys(examples);
  return `<div class="code-window" data-tabs><div class="tab-bar"><div role="tablist" aria-label="Example language">${tabs.map((t, i) => `<button id="t-${t}" role="tab" aria-controls="p-${t}" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${t}</button>`).join("")}</div><button data-copy-code class="copy-btn">Copy</button></div>${tabs.map((t, i) => `<div id="p-${t}" role="tabpanel" aria-labelledby="t-${t}" ${i ? "hidden" : ""}><pre class="code-pre"><code>${escapeHtml(examples[t])}</code></pre></div>`).join("")}</div>`;
}
function page(key, name, headline, description, body) {
  const a = availability[key];
  renderPage({
    filePath: key + "/index.html",
    canonicalPath: "/" + key + "/",
    title: name + " — CyberFly",
    description,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://cyberfly.io/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name,
            item: "https://cyberfly.io/" + key + "/",
          },
        ],
      },
    ],
    mainHtml: `<section class="page-header"><div class="container"><nav class="breadcrumb" aria-label="Breadcrumb">${link("/", "Home")} / ${name}</nav><div class="product-heading"><div><p class="section-eyebrow">${name}</p><h1>${headline}</h1><p class="section-lead">${description}</p></div>${products[key] ? illustration(key) : ""}</div>${a ? `<p class="acceptance"><strong>${a.status}</strong> · ${a.detail}</p>` : ""}</div></section>${body}`,
  });
}
export function buildCorePages() {
  const description =
    "CyberFly is an open-source decentralized cloud infrastructure platform building a unified peer-to-peer network for AI inference, isolated compute, distributed databases and content-addressed storage.";
  renderPage({
    filePath: "index.html",
    canonicalPath: "/",
    title: "CyberFly — Decentralized AI, Compute, Database & Storage",
    description,
    extraScripts: [publicStatusScript],
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "CyberFly",
        url: "https://cyberfly.io/",
        logo: "https://cyberfly.io/assets/images/newlogo.png",
      },
      {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "CyberFly Rust Node",
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Linux",
        url: repo,
      },
    ],
    mainHtml:
      `<section id="home" class="cloud-hero"><div class="container hero-grid"><div><p class="section-eyebrow">THE DECENTRALIZED CLOUD</p><h1>The cloud<br><em>without</em><br>boundaries.</h1><p class="hero-lead">Run AI, deploy compute, query distributed databases and store data across a peer-to-peer network of independent infrastructure.</p><div class="hero-actions">${button("/run-node/", "Run a Node", true)}${button("/developers/", "Start Building")}</div><div class="hero-links">${link("/run-node/#downloads", "Download Binaries")}${link(repo, "View GitHub")}</div></div>${mesh()}</div></section>` +
      `<div class="stat-strip"><div class="stat-cell"><strong>Iroh QUIC P2P</strong><span>Encrypted peer transport &amp; gossip mesh</span></div><div class="stat-cell"><strong>Rust Native</strong><span>Single binary for server, desktop &amp; edge</span></div><div class="stat-cell"><strong>4 Platforms</strong><span>Linux, macOS, Windows &amp; Android APK</span></div><div class="stat-cell"><strong>100% Open Source</strong><span>Self-host or join the public mesh</span></div></div>` +
      section(
        "Products",
        "Everything you need to build. One distributed network.",
        `<div class="product-grid" id="capabilities">${Object.entries(products)
          .map(
            ([key, [name, desc]]) =>
              `<a class="product-tile" href="/${key}/">${illustration(key)}<h3>CyberFly ${name}</h3><p>${desc}</p><small>${availability[key].status}</small></a>`,
          )
          .join("")}</div>`,
        "features",
      ) +
      section(
        "Model catalog",
        "Choose a model for your workload.",
        rows([
          ["Language", "Gemma 4 E4B IT QAT"],
          ["Embeddings", "EmbeddingGemma 2"],
          ["OCR", "PP-OCRv5/v6"],
          ["Speech", "Mithi Tiny and Supertonic 3"],
        ]) +
          `<p>Developer Preview. Live model execution awaits acceptance.</p>${link("/models/", "Explore model profiles")}`,
      ) +
      section(
        "Developer experience",
        "Discover what your gateway can run.",
        `<p>Set GATEWAY to your authorized gateway origin and API_KEY to its tenant credential. This development-preview request lists its model catalog.</p>${exampleTabs()}${link("/developers/", "Read the API reference")}`,
      ) +
      section(
        "Distributed architecture",
        "From application to independent peer.",
        rows([
          [
            "Gateway",
            "Accepts API requests and authenticates tenant credentials.",
          ],
          [
            "Scheduler",
            "Matches resource requirements with signed worker advertisements.",
          ],
          [
            "Worker",
            "Receives the request over QUIC and returns results through the gateway. Multi-host acceptance is pending.",
          ],
        ]),
      ) +
      section(
        "Node participation",
        "Your hardware. Part of the cloud.",
        `<p>Contribute disk space, serve application data, join the distributed crawl mesh, or prepare a Linux host for inference and compute.</p><div class="node-cta-strip">${button("/run-node/", "Download &amp; Run a Node", true)}${button("/nodes/", "Explore node roles")}</div>`,
      ) +
      section(
        "Open source",
        "Inside the Rust node.",
        rows([
          ["Transport &amp; data", "Iroh, Iroh Blobs, Sled and Automerge"],
          ["Inference", "llama.cpp, NCNN and ONNX Runtime"],
          ["Virtualization", "Firecracker and Linux KVM"],
        ]) + link(repo, "Explore the source"),
      ) +
      section(
        "Edge infrastructure",
        "Extend the network to smaller devices.",
        `<p>Android and ARM devices can participate as policies and runtime support allow. Mobile inference awaits physical-device validation.</p>${link("/edge/", "Explore edge infrastructure")}`,
      ) +
      section(
        "Network status",
        "Read the public node.",
        `${publicStatus}${link("/network/", "Open network explorer")}`,
      ) +
      section(
        "Get started",
        "Build on open infrastructure.",
        `<div class="hero-actions">${button("/run-node/", "Download &amp; Run a Node", true)}${button("/developers/", "Start Building")}</div>`,
      ),
  });
  page(
    "ai",
    "CyberFly AI",
    products.ai[2],
    products.ai[1],
    section(
      "Inference pipeline",
      "Route work to a compatible runtime.",
      rows([
        [
          "Language and retrieval",
          "Stream chat completions and generate multilingual embeddings for semantic retrieval. llama.cpp runs through Rust FFI. Image input requires compatible projection weights and a validated worker.",
        ],
        [
          "Document intelligence",
          "NCNN through ncnn-rust supplies an OCR path for extracting text and geometry.",
        ],
        [
          "Speech synthesis",
          "ONNX Runtime bindings target Mithi Tiny for Indian-language and code-mixed speech, and Supertonic 3 for multilingual speech.",
        ],
        [
          "Hardware and delivery",
          "Resource-aware scheduling matches installed models to CPU and compatible accelerator resources. Iroh Blobs transfers model artifacts. Supervised native workers isolate crashes in subprocesses and QUIC carries remote requests.",
        ],
      ]) + link("/models/", "Review model requirements"),
    ),
  );
  page(
    "compute",
    "CyberFly Compute",
    products.compute[2],
    products.compute[1],
    section(
      "Compute architecture",
      "From lease to MicroVM.",
      rows([
        [
          "Provision",
          "A tenant requests vCPUs, memory, an approved kernel and a root filesystem. The control plane schedules local or remote provisioning.",
        ],
        [
          "Boot",
          "Linux KVM hosts use Firecracker with a jailer. Catalog checksums identify approved images. Content-addressed blobs can deliver artifacts between hosts.",
        ],
        [
          "Operate",
          "Leases bound instance lifetime. Configuration covers workspaces and usage metering. Validate workspace retention and workload execution on the target host before use.",
        ],
      ]) +
        link(
          docs + "PHASE2_ACCEPTANCE_REPORT.md",
          "Read compute acceptance evidence",
        ),
    ),
  );
  page(
    "storage",
    "CyberFly Storage",
    products.storage[2],
    products.storage[1],
    section(
      "Blob lifecycle",
      "Address files by their contents.",
      rows([
        [
          "Import",
          "POST a multipart file using the blob field to /blobs/upload. Keep the returned content identifier.",
        ],
        [
          "Retrieve",
          "GET /blobs/{hash} on a node that holds the blob. Iroh Blobs uses BLAKE3 content addressing to verify transferred bytes.",
        ],
        [
          "Distribute",
          "Peers can transfer application files, model weights and approved compute images. A reachable holder and sufficient disk space are required.",
        ],
        [
          "Retain",
          "Operators control local persistence. Keep independent copies for a specific retention policy.",
        ],
      ]) + link("/developers/", "Read storage documentation"),
    ) +
      section(
        "Storage FAQ",
        "What keeps a file available?",
        "<details open><summary>Who retains my data?</summary><p>A node holding a local copy must remain reachable. A content hash identifies bytes even when every holder is offline.</p></details><details><summary>How can another peer check the bytes?</summary><p>Iroh Blobs verifies transfers against their content hash. Keep the expected hash from a source you trust.</p></details>",
      ),
  );
  page(
    "edge",
    "Edge and Mobile",
    "The cloud extends beyond the data center.",
    "The Rust-based Waft client selects hardware-appropriate model profiles for phones and desktops.",
    section(
      "Participation policy",
      "Work within the device budget.",
      rows([
        [
          "Opt in",
          "Owners enable sharing and choose charging-only or Wi-Fi-only participation.",
        ],
        [
          "Readiness",
          "Battery, thermal state and available memory constrain work and model loading.",
        ],
        [
          "Hardware",
          "Android and iOS profiles target LiteRT-LM. Desktops target larger language and embedding models. Low-power servers and ARM systems can run compatible storage profiles.",
        ],
        [
          "Client lineage",
          "Waft succeeds the Flutter mobile-node client. On-device runtime bindings and thermal acceptance remain in development.",
        ],
      ]) +
        link(
          "https://github.com/cyberfly-io/cyberfly-waft",
          "Inspect the Waft client",
        ),
    ),
  );
}
export function buildOperatorPages() {
  page(
    "run-node",
    "Run a Node",
    "Download & run a CyberFly node.",
    "Join the peer-to-peer network with prebuilt Linux server binaries, Docker images, or the CyberFly Waft desktop and Android apps.",
    section(
      "Quick start",
      "Up and running in three steps.",
      `<div class="step-list">` +
        `<div class="step-card"><span class="step-num">01 / DOWNLOAD</span><h3>Grab your platform binary</h3><p>Choose the headless Rust server binary for Linux VPS/bare-metal, or CyberFly Waft for desktop and Android.</p></div>` +
        `<div class="step-card"><span class="step-num">02 / VERIFY</span><h3>Confirm SHA-256 checksum</h3><p>Every GitHub Release ships with <code>SHA256SUMS.txt</code> so you can verify artifact integrity before running.</p></div>` +
        `<div class="step-card"><span class="step-num">03 / CONNECT</span><h3>Auto-join the Iroh mesh</h3><p>Start the binary to generate your Ed25519 node identity and join the peer discovery, storage, and crawl gossip topics.</p></div>` +
      `</div>` +
      `<div class="node-cta-strip">${button(nodeReleases, "Server Releases (GitHub)", true)}${button(waftReleases, "Desktop &amp; Android Releases")}${button(dockerHub, "Docker Hub")}</div>`,
      "downloads",
    ) +
      section(
        "Server / Headless Node",
        "CyberFly Rust Node binaries.",
        `<p>Built on <code>debian:bookworm</code> for broad Linux GLIBC compatibility with native storage, GraphQL, P2P sync, and the distributed crawl mesh.</p>` +
        `<div class="download-grid">` +
          `<div class="download-card"><div class="download-card-head"><h3>Linux x86_64 (amd64)</h3><span class="platform-badge">Server</span></div><p>Prebuilt static-linked native node for Intel/AMD VPS and bare-metal hosts.</p><ul class="download-files"><li>cyberfly-rust-node-linux-amd64</li><li>cyberfly-rust-node-linux-amd64.tar.gz</li><li>SHA256SUMS.txt</li></ul><a class="btn btn-primary btn-sm" href="${nodeReleases}">Download Release</a></div>` +
          `<div class="download-card"><div class="download-card-head"><h3>Linux ARM64 (aarch64)</h3><span class="platform-badge">ARM</span></div><p>Prebuilt native node for AWS Graviton, Ampere, Raspberry Pi 5, and ARM servers.</p><ul class="download-files"><li>cyberfly-rust-node-linux-arm64</li><li>cyberfly-rust-node-linux-arm64.tar.gz</li><li>SHA256SUMS.txt</li></ul><a class="btn btn-primary btn-sm" href="${nodeReleases}">Download Release</a></div>` +
        `</div>` +
        `<pre class="code-pre"><code># 1. Verify downloaded binary checksum
sha256sum -c SHA256SUMS.txt --ignore-missing

# 2. Extract and run (Linux x86_64 example)
tar -xzf cyberfly-rust-node-linux-amd64.tar.gz
chmod +x cyberfly-rust-node-linux-amd64
./cyberfly-rust-node-linux-amd64</code></pre>` +
        `<pre class="code-pre"><code># Or run via Docker (multi-arch linux/amd64 + linux/arm64)
docker run -d --name cyberfly-node --restart unless-stopped \\
  -p 31000:31000 \\
  -v cyberfly-data:/data \\
  cyberfly/cyberfly_node:latest</code></pre>`,
        "server",
      ) +
      section(
        "Desktop & Mobile App",
        "CyberFly Waft downloads.",
        `<p>Lightweight Rust client for laptops, desktops, and Android phones with opt-in resource sharing, local storage, wallet, and zero-regex crawl mesh participation.</p>` +
        `<div class="download-grid download-grid-4">` +
          `<div class="download-card"><div class="download-card-head"><h3>Linux</h3><span class="platform-badge">x64</span></div><p>Debian package or portable tarball.</p><ul class="download-files"><li>*.deb</li><li>cyberfly-app-linux-x64.tar.gz</li></ul><a class="btn btn-primary btn-sm" href="${waftReleases}">Download</a></div>` +
          `<div class="download-card"><div class="download-card-head"><h3>macOS</h3><span class="platform-badge">DMG</span></div><p>Installer disk image and .app zip.</p><ul class="download-files"><li>*.dmg</li><li>cyberfly-app-macos.zip</li></ul><a class="btn btn-primary btn-sm" href="${waftReleases}">Download</a></div>` +
          `<div class="download-card"><div class="download-card-head"><h3>Windows</h3><span class="platform-badge">x64</span></div><p>MSI, NSIS installer, or portable zip.</p><ul class="download-files"><li>*.msi · *.exe</li><li>cyberfly-app-windows-x64.zip</li></ul><a class="btn btn-primary btn-sm" href="${waftReleases}">Download</a></div>` +
          `<div class="download-card"><div class="download-card-head"><h3>Android</h3><span class="platform-badge">ARM64</span></div><p>Signed release APK with LiteRT-LM.</p><ul class="download-files"><li>*.apk (arm64-v8a)</li><li>SHA256SUMS.txt</li></ul><a class="btn btn-primary btn-sm" href="${waftReleases}">Download</a></div>` +
        `</div>` +
        `<p>Release binaries are published automatically on every <code>v*</code> tag push. <a href="${repo}">cyberfly-rust-node source</a> · <a href="${waftRepo}">cyberfly-waft source</a> · <a href="/nodes/">Node roles &amp; operations</a></p>`,
        "waft",
      ) +
      section(
        "Build from source",
        "Compile locally with Cargo.",
        `<pre class="code-pre"><code>git clone ${repo}.git
cd cyberfly-rust-node
cargo build --release --no-default-features
./target/release/cyberfly-rust-node</code></pre>` +
        `<p>Check <a href="/hardware/">Hardware Requirements</a> before enabling AI inference or Firecracker KVM microVMs. Always back up your node identity key and data directory before upgrading.</p>`,
        "source",
      ),
  );
  page(
    "nodes",
    "Node operation",
    "Turn your hardware into cloud infrastructure.",
    "Choose a role that fits your hardware and the acceptance level of its runtime.",
    section(
      "Downloads",
      "Ready-to-run node binaries.",
      `<p>Grab prebuilt Linux server binaries, Docker images, or the CyberFly Waft desktop and Android installers from our dedicated download page.</p><div class="node-cta-strip">${button("/run-node/", "Open Run a Node &amp; Downloads", true)}${button(nodeReleases, "Server Releases")}${button(waftReleases, "Waft Releases")}</div>`,
    ) +
      section(
        "Roles",
      "Choose what to contribute.",
      rows([
        [
          "Storage and database",
          "Provide disk space for Iroh Blobs and Sled-backed GraphQL records.",
        ],
        [
          "CPU and GPU inference",
          "Reserve memory for weights and KV cache. Accelerator support depends on the runtime build and compatible device.",
        ],
        [
          "Firecracker compute",
          "Provide a Linux host with /dev/kvm, jailer, and approved kernel and root filesystem images.",
        ],
        [
          "Edge and hybrid",
          "Mobile workers obey opt-in device policies. Hybrid profiles combine gateway and worker roles.",
        ],
      ]),
    ) +
      section(
        "Native Linux",
        "Start with a storage node.",
        `<pre class="code-pre"><code>git clone --branch feat/decentralized-compute-ai-inference https://github.com/cyberfly-io/cyberfly-rust-node.git
cd cyberfly-rust-node
cargo build --release --no-default-features
CYBERFLY_CONFIG=deploy/profiles/storage-only.toml ./target/release/cyberfly-rust-node</code></pre><p>Review the profile and storage directory before starting. Preserve the node identity and keep the HTTP API behind TLS and access controls.</p>`,
      ) +
      section(
        "Operations",
        "Manage the host lifecycle.",
        rows([
          [
            "Resources and models",
            "Set reserved system memory in the role profile. Review scripts/build-linux-native.sh and scripts/download-models.sh before provisioning a native worker.",
          ],
          [
            "Container deployment",
            "The Dockerfile copies a prebuilt cyberfly-rust-node binary for TARGETARCH into the image. Supply that binary in the build context, mount the configured data directory persistently, and restrict published API ports. Native AI and KVM require host-specific configuration.",
          ],
          [
            "Monitoring",
            "Peer reputation, reliability tracking, circuit breakers and bandwidth throttling inform the node’s network health metrics.",
          ],
          [
            "Upgrade and rollback",
            "Stop writes, stop the service and back up the data directory, configuration and identity. Stage the new release against a copy. On failure restore the previous binary and its matching snapshot before restart.",
          ],
        ]) +
          link(
            docs + "DEPLOYMENT_AND_OPERATIONS.md",
            "Open the operator guide",
          ),
      ),
  );
  page(
    "pricing",
    "Pricing",
    "Infrastructure pricing",
    "Pricing will be announced following network benchmarking.",
    section(
      "Metering dimensions",
      "How usage is measured.",
      rows([
        [
          "AI inference",
          "Input and output tokens, embeddings, OCR pages, TTS characters or audio duration.",
        ],
        [
          "Compute",
          "vCPU-hours, memory GB-hours and persistent workspace storage.",
        ],
        [
          "Database",
          "Stored data, read and write operations, and data transfer.",
        ],
        ["Storage", "GB-month, bandwidth and replication where supported."],
      ]) +
        "<p>These are proposed pricing dimensions. Approved rates are pending.</p>",
    ),
  );
}
