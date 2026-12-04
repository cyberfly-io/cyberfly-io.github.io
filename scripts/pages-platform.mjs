import { renderPage, escapeHtml } from "./render-site.mjs";
import { availability } from "./availability.mjs";
import { illustration } from "./diagrams.mjs";

const revision = "25481e5580795a850a6bdf1066e35443cbcaf438";
const source =
  "https://github.com/cyberfly-io/cyberfly-rust-node/blob/" + revision;
const code = (value) =>
  '<pre class="code-pre"><code>' + escapeHtml(value) + "</code></pre>";
const section = (title, content) =>
  '<section class="section"><div class="container"><h2>' +
  title +
  "</h2>" +
  content +
  "</div></section>";

function page(slug, name, headline, description, content, scripts = []) {
  const url = "https://cyberfly.io/" + slug + "/";
  let heading =
    "<h1>" + headline + '</h1><p class="section-lead">' + description + "</p>";
  if (slug === "database") {
    const { status, detail } = availability.database;
    heading =
      '<div class="product-heading"><div><p class="section-eyebrow">' +
      name +
      "</p>" +
      heading +
      "</div>" +
      illustration(slug) +
      '</div><p class="acceptance"><strong>' +
      status +
      "</strong> · " +
      detail +
      "</p>";
  }
  renderPage({
    filePath: slug + "/index.html",
    canonicalPath: "/" + slug + "/",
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
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
    ],
    extraScripts: scripts,
    extraHead: '<link rel="stylesheet" href="/css/platform.css">',
    mainHtml:
      '<section class="page-header"><div class="container"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>' +
      name +
      "</span></nav>" +
      heading +
      "</div></section>" +
      content,
  });
}

const writeExample = `import os, requests
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey

signer = Ed25519PrivateKey.from_private_bytes(bytes.fromhex(os.environ["SIGNING_SEED_HEX"]))
public_key = signer.public_key().public_bytes_raw().hex()
db = "workshop-" + public_key
endpoint = os.environ["GATEWAY"].rstrip("/") + "/graphql"

def submit(key, value, store_type, **options):
    message = f"{db}:{key}:{value}".encode("utf-8")
    data = dict(dbName=db, key=key, value=value, storeType=store_type,
                publicKey=public_key, signature=signer.sign(message).hex(), **options)
    response = requests.post(endpoint, timeout=15, json={
        "query": "mutation Put($input: SignedData!) { submitData(input: $input) { success message } }",
        "variables": {"input": data}
    })
    response.raise_for_status()
    body = response.json()
    if body.get("errors") or not body["data"]["submitData"]["success"]:
        raise RuntimeError(body)
    return body["data"]["submitData"]

submit("sensors", '{"devices":[{"room":"lab","active":true}]}', "JSON")
fields = '[{"key":"event","value":"sensor-online"}]'
submit("events", fields, "Stream", streamFields=fields)`;

const verifyExample = `import json
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PublicKey

def verified_json(db, row, original_value, trusted_key_hex):
    prefix = db + ":"
    if (not db.endswith("-" + trusted_key_hex)
            or row["publicKey"] != trusted_key_hex
            or not row["key"].startswith(prefix)):
        raise ValueError("Unexpected signer or namespace")
    key = row["key"][len(prefix):]
    public_key = Ed25519PublicKey.from_public_bytes(bytes.fromhex(trusted_key_hex))
    public_key.verify(bytes.fromhex(row["signature"]),
                      f"{db}:{key}:{original_value}".encode("utf-8"))
    return json.loads(original_value)`;

function database() {
  const queries = [
    [
      "Filter nested JSON",
      'query Devices($db: String!) {\n  filterJson(dbName: $db, key: "sensors",\n    jsonPath: "$.devices[?(@.active == true)].room") { key value }\n}',
    ],
    [
      "Read a stream range",
      'query Events($db: String!, $from: String!, $to: String!) {\n  getStream(dbName: $db, key: "events", start: $from, end: $to, count: 20) {\n    id fields { key value }\n  }\n}',
    ],
    [
      "Read a time window",
      'query Metrics($db: String!, $from: String!, $to: String!) {\n  getTimeseries(dbName: $db, key: "temperature",\n    fromTimestamp: $from, toTimestamp: $to) { timestamp value }\n}',
    ],
    [
      "Find nearby records",
      'query Nearby($db: String!) {\n  searchGeoRadius(dbName: $db, key: "stations", longitude: 77.59,\n    latitude: 12.97, radius: 10, unit: "km") { member longitude latitude }\n}',
    ],
  ];
  page(
    "database",
    "CyberFly Database",
    "Application data, distributed by design.",
    "Write signed application records to a Rust node, persist them locally with Sled, and query them through GraphQL.",
    section(
      "From signed write to local read",
      '<figure class="db-flow"><div>Application<small>Ed25519 signature</small></div><i aria-hidden="true"></i><div>GraphQL node<small>Verify and persist</small></div><i aria-hidden="true"></i><div>Peer nodes<small>Exchange operations</small></div></figure><p>Strings, hashes, lists and sets cover everyday records. Sorted sets order members by score. JSON documents support nested data, streams hold events, time series store numeric samples, and geospatial keys index named coordinates.</p>',
    ) +
      section(
        "Write a document and publish an event",
        "<p>Run this Python example with requests and cryptography 40 or newer. Set GATEWAY to your authorized node and supply a private 32-byte Ed25519 seed through your secret manager. Every write signs the exact UTF-8 database name, key and original value joined by colons.</p>" +
          code(writeExample),
      ) +
      section(
        "Query your data",
        "<p>Send these operations to POST /graphql. Bind $db to the namespace used for submission. Time-series bounds are Unix timestamps expressed as strings. Stream bounds use stream entry IDs.</p>" +
          queries
            .map(
              ([t, q]) =>
                '<details class="platform-detail"><summary>' +
                t +
                "</summary>" +
                code(q) +
                "</details>",
            )
            .join(""),
      ) +
      section(
        "Verify each returned record",
        "<p>getAllJson returns data, publicKey and signature. For a whole-document write, use the returned namespaced key and verify each signature against an independently trusted public key. Consume the verified payload returned by the function. Keep the original signed value bytes because parsing and reserializing JSON can change them. The signed envelope covers the database, key and value. Additional operation fields and server timestamps are outside that envelope.</p>" +
          code(verifyExample),
      ) +
      section(
        "Synchronization and query boundaries",
        '<p>Each node applies accepted writes to local storage. Peer discovery and signed operation exchange let connected nodes catch up. Automerge tracks synchronization state, and an in-memory operation-ID set suppresses repeated application. Reads can differ across peers during disconnection or lag.</p><p>Document handling tracks a supplied <code>_id</code> for deduplication. The storage and filtering modules include reverse stream reads, sorting, pagination and time-series aggregation. The checked-in GraphQL schema exposes bounded stream reads, per-document JSONPath filters and time-range queries. Inspect your node’s <code>/schema.graphql</code> before depending on additional operations.</p><p><a href="' +
          source +
          '/src/graphql.rs">GraphQL resolvers</a> · <a href="' +
          source +
          '/src/sync.rs">Synchronization implementation</a></p>',
      ),
  );
}

function security() {
  page(
    "security",
    "Security",
    "Security across independent infrastructure.",
    "Follow a request from its tenant credential through scheduling, peer transport and execution on an independently operated machine.",
    section(
      "At the gateway",
      "<p>When authentication is enabled, REST clients present a configured tenant-bound bearer token or X-API-Key. The gateway checks tenant identity and applies rate limits before processing requests. Usage records use idempotency controls to prevent duplicate metering. API key provisioning belongs to the gateway operator. GraphQL and blob routes use a separate router. Operators handling private data should enforce access controls for those routes at their gateway.</p>",
    ) +
      section(
        "Across the network",
        "<p>Ed25519 node identities, signed resource advertisements and model manifests establish who produced network metadata. Timestamp checks and replay controls constrain reuse of signed messages. Content hashes let recipients verify artifact integrity. Peer reputation, circuit breakers and bandwidth throttles help nodes manage unreliable peers.</p>",
      ) +
      section(
        "On the execution host",
        '<p>An executing operator can access plaintext inference inputs. Encrypted QUIC transport protects data in transit. Choose an operator appropriate for the sensitivity of the workload. Native workers provide process separation. Firecracker provisioning checks approved kernel and root filesystem images and uses the jailer. Live Linux KVM isolation acceptance remains pending.</p><p><a href="' +
          source +
          '/docs/SECURITY.md">Backend security design</a> · <a href="' +
          source +
          '/docs/PHASE2_ACCEPTANCE_REPORT.md">Acceptance evidence</a></p>',
      ),
  );
}

function consolePage() {
  const items = [
    ["overview", "Overview"],
    ["keys", "API Keys"],
    ["playground", "AI Playground"],
    ["models", "Models"],
    ["compute", "Compute Instances"],
    ["databases", "Databases"],
    ["storage", "Storage"],
    ["usage", "Usage"],
    ["billing", "Billing"],
    ["settings", "Settings"],
  ];
  const panels = {
    overview:
      '<p>Use a gateway you operate or have permission to access. Opening this console makes no request to a node.</p><a href="#settings">Configure a gateway</a>',
    keys: "<p>Key management unavailable. Ask your gateway operator to provision or revoke a tenant credential. Enter a provisioned key in Settings.</p>",
    playground: '<a href="/playground/">Open the AI Playground</a>',
    models:
      '<p>List manifests and loaded capabilities reported by this gateway.</p><button data-action="models">Read models</button>',
    compute:
      '<p>List compute instances visible to the current credential.</p><button data-action="compute">Read instances</button>',
    databases:
      '<p>Read signed JSON documents from a database namespace you are authorized to inspect.</p><label>Database namespace <input id="database-name" autocomplete="off"></label> <button data-action="databases">Read documents</button><p><a href="/database/">Signed write examples</a></p>',
    storage:
      '<p>Download a blob by its content hash, or upload a file to your configured node.</p><label>Blob hash <input id="blob-hash" autocomplete="off"></label> <button data-action="download">Download blob</button><p><label>File to upload <input type="file" id="blob-file"></label> <button data-action="upload">Upload file</button></p><a id="blob-result" hidden download="cyberfly-blob">Save returned blob</a>',
    usage:
      '<p>Read metering records returned for this tenant.</p><button data-action="usage">Read usage</button>',
    billing:
      '<p>Billing unavailable. A billing account and invoice API have yet to be published.</p><a href="/pricing/">Pricing categories</a>',
    settings:
      '<p>Use HTTPS or a loopback node. For a separate website origin, configure the gateway proxy to allow that origin, the Authorization header and OPTIONS preflight on /v1 routes. Settings last for this page session. A new gateway clears the credential and previous results.</p><label>Gateway origin <input id="console-origin" type="url" placeholder="https://gateway.example" autocomplete="off"></label><label>Tenant API key (optional) <input id="console-key" type="password" autocomplete="off"></label>',
  };
  page(
    "console",
    "Developer Console",
    "Developer console.",
    "Inspect models, compute instances, signed documents, blobs and usage from your own CyberFly gateway.",
    '<section class="section"><div class="container console-layout"><nav aria-label="Console sections">' +
      items
        .map(([id, name]) => '<a href="#' + id + '">' + name + "</a>")
        .join("") +
      "</nav><div>" +
      items
        .map(
          ([id, name]) =>
            '<section class="console-panel" id="' +
            id +
            '"><h2>' +
            name +
            "</h2>" +
            panels[id] +
            "</section>",
        )
        .join("") +
      '<p id="console-status" role="status"></p><pre class="code-pre" id="console-result" hidden></pre></div></div></section>',
    ['<script src="/js/console.js" defer></script>'],
  );
}

export function platformPages() {
  database();
  security();
  consolePage();
}
