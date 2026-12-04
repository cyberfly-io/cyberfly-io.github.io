import { renderPage } from "./render-site.mjs";
import { availability } from "./availability.mjs";

const chat = {
  messages: [{ role: "user", content: "Explain peer discovery." }],
  max_tokens: 128,
};
const embedding = {
  input: "Routing across peers",
  dimensions: 256,
  mode: "query",
};
const speech = {
  input: "Welcome to CyberFly.",
  language: "en",
  response_format: "wav",
};

const families = [
  [
    "gemma-4-e4b-it-qat",
    "Gemma 4 E4B IT QAT",
    "Language models,Vision",
    "llama.cpp",
    "Instruction-following chat with an optional vision projector.",
    "Text and image input, text output",
    "Multilingual profile",
    "UD-Q4_K_XL",
    "4 cores, 4.22 GB weights plus context and projector memory",
    "unsloth/gemma-4-E4B-it-qat-GGUF",
    "chat/completions",
    chat,
  ],
  [
    "embeddinggemma-2",
    "EmbeddingGemma 2",
    "Embeddings,Vision",
    "llama.cpp",
    "Query and document vectors for multilingual semantic retrieval.",
    "Text to vectors, optional multimodal projector",
    "Multilingual profile",
    "Q8_0",
    "2 cores, 310 MB weights plus context memory",
    "unsloth/embeddinggemma-2-GGUF",
    "embeddings",
    embedding,
  ],
  [
    "pp-ocrv5",
    "PP-OCRv5/v6",
    "OCR,Vision",
    "NCNN",
    "Select a recognition profile to extract text lines and quadrilateral coordinates.",
    "Image or PDF to text and geometry",
    "Registry includes English, Tamil, Telugu, Hindi and Arabic",
    "FP32",
    "1 core, 128 MiB RAM",
    "qefro/pp-OCRv5-6-ncnn",
    "ocr",
    {
      language: "en",
      profile: "v6_small",
      mime_type: "image/png",
      data_base64: "<base64-encoded PNG>",
    },
  ],
  [
    "mithi-tiny",
    "Mithi Tiny",
    "Text to speech",
    "ONNX Runtime",
    "Indic and English code-mixed speech with two selectable voices.",
    "Text to audio",
    "Hindi, English, Bengali, Gujarati, Kannada, Malayalam, Marathi, Odia, Punjabi, Tamil and Telugu",
    "INT8/INT4",
    "1 core, 128 MiB RAM",
    "Oomni/mithi-tiny",
    "audio/speech",
    { ...speech, voice: "satvik" },
  ],
  [
    "supertonic-3",
    "Supertonic 3",
    "Text to speech",
    "ONNX Runtime",
    "Multilingual synthesis with ten voice profiles and WAV export.",
    "Text to audio",
    "31 registry language codes including English, French, Arabic, Korean, Hindi and Japanese",
    "FP32-ONNX",
    "2 cores, 768 MiB RAM",
    "Supertone/supertonic-3",
    "audio/speech",
    { ...speech, voice: "F1" },
  ],
  [
    "gemma-4-e2b-it-litert-lm",
    "Gemma 4 E2B",
    "Mobile and edge,Language models,Vision",
    "LiteRT-LM",
    "Mobile chat profile for opt-in edge devices.",
    "Text and image input, text output profile",
    "Multilingual profile",
    "LiteRT mixed 2/4/8-bit",
    "4 cores, 1.2 GB RAM plus context memory",
    "litert-community/gemma-4-E2B-it-litert-lm",
  ],
  [
    "embeddinggemma-2-text-270m-litert-lm",
    "EmbeddingGemma 2 LiteRT-LM",
    "Mobile and edge,Embeddings",
    "LiteRT-LM",
    "Compact text embedding profile for mobile devices.",
    "Text to vectors",
    "Multilingual profile",
    "LiteRT-270M registry variant",
    "2 cores, 256 MiB RAM plus context memory",
    "litert-community/embeddinggemma-2-text-270m-litert-lm",
  ],
];
const escape = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const root = "/models/";
const status = (runtime) =>
  runtime === "LiteRT-LM" ? availability.edge : availability.ai;
function header(title, description, path) {
  return `<section class="page-header"><div class="container"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span>${path === root ? "Models" : '<a href="/models/">Models</a>'}</nav><h1>${title}</h1><p class="section-lead">${description}</p></div></section>`;
}
function page(path, title, description, body, scripts = []) {
  const links = [
    ["Home", "/"],
    ["Model catalog", root],
  ];
  if (path !== root) links.push([title, path]);
  renderPage({
    filePath: path.slice(1) + "index.html",
    canonicalPath: path,
    title: title + " — CyberFly",
    description,
    extraScripts: scripts,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: links.map(([name, item], i) => ({
          "@type": "ListItem",
          position: i + 1,
          name,
          item: "https://cyberfly.io" + item,
        })),
      },
    ],
    mainHtml:
      header(title, description, path) +
      `<section class="section"><div class="container stack-lg">${body}</div></section>`,
  });
}
export function buildModels() {
  const options = [
    "Language models",
    "Embeddings",
    "Vision",
    "OCR",
    "Text to speech",
    "Mobile and edge",
  ];
  const cards = families
    .map(
      ([id, name, categories, runtime, description]) =>
        `<article class="card" data-model-categories="${categories}"><span class="badge badge-preview">${status(runtime).status}</span><h2><a href="/models/${id}/">${name}</a></h2><p>${description}</p><p class="mono">${runtime} · ${categories.replaceAll(",", " / ")}</p></article>`,
    )
    .join("");
  page(
    root,
    "Model catalog",
    "Explore language, vision and speech models in the CyberFly registry. Each profile lists its runtime and host requirements.",
    `<div class="grid-2"><label>Search models<input id="model-search" type="search" class="input" placeholder="Name or runtime"></label><label>Category<select id="model-category" class="select"><option value="">All categories</option>${options.map((n) => `<option>${n}</option>`).join("")}</select></label></div><p role="status" id="model-count">7 profiles</p><div class="grid-2">${cards}</div>`,
    ['<script src="/js/models.js" defer></script>'],
  );
  for (const [
    id,
    name,
    categories,
    runtime,
    description,
    modalities,
    languages,
    quant,
    hardware,
    upstream,
    route,
    payload,
  ] of families) {
    const license =
      id === "supertonic-3" ? "BigScience Open RAIL-M" : "Apache-2.0";
    const licenseNote = id.includes("gemma")
      ? " The CyberFly registry labels this family Gemma. Review the license accompanying your selected revision."
      : "";
    const specs = [
      ["Categories", categories.replaceAll(",", " / ")],
      ["Runtime", runtime],
      ["Modalities", modalities],
      ["Registry language coverage", languages],
      ["Upstream license", license + "." + licenseNote],
      ["Weight format", quant],
      ["Manifest minimum", hardware],
      ["Availability", status(runtime).status],
    ];
    const request = route
      ? `curl --fail-with-body "$CYBERFLY_GATEWAY/v1/${route}" -H "Authorization: Bearer $CYBERFLY_API_KEY" -H "Content-Type: application/json" -d '${JSON.stringify({ model: id, ...payload })}'${route === "audio/speech" ? " --output speech.wav" : ""}`
      : 'curl --fail-with-body "$CYBERFLY_GATEWAY/v1/models" -H "Authorization: Bearer $CYBERFLY_API_KEY"';
    page(
      root + id + "/",
      name,
      description,
      `<div class="table-wrap"><table class="spec-table"><caption>Model profile</caption><tbody>${specs.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join("")}</tbody></table></div><div><h2>Execution and acceptance</h2><p>${status(runtime).detail} End-to-end benchmarks and language-by-language acceptance results for this profile are unpublished. Hardware figures are manifest estimates.</p><p><a href="https://huggingface.co/${upstream}">Upstream model and license</a></p></div><div><h2>Developer preview request</h2><p>${route ? "Run against an authorized gateway with the selected model loaded." : "List manifests on your gateway to inspect mobile profiles. Physical-device execution is awaiting acceptance."}</p><pre class="code-pre"><code>${escape(request)}</code></pre><a href="/developers/">Gateway setup and authentication</a></div>`,
    );
  }
}
