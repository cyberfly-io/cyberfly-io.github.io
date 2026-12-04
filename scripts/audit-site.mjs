import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");

function collectHtmlFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if ([".git", "scripts", "_src", "node_modules"].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) collectHtmlFiles(full, out);
    else if (entry.name.endsWith(".html")) out.push(full);
  }
  return out;
}

const files = collectHtmlFiles(ROOT);
const errors = [];
const stats = [];

const sitemapXml = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
const sitemapLocs = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) =>
  m[1].replace("https://cyberfly.io", "")
);

for (const file of files) {
  const rel = path.relative(ROOT, file).replace(/\\/g, "/");
  const html = fs.readFileSync(file, "utf8");
  const route = rel === "index.html" ? "/" : rel.endsWith("/index.html") ? `/${rel.slice(0, -10)}` : `/${rel}`;

  // 1. Check single <h1
  const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
  if (h1Count !== 1) errors.push(`${rel}: expected 1 <h1>, found ${h1Count}`);

  // 2. Check canonical
  if (!/<link\s+rel="canonical"/i.test(html)) errors.push(`${rel}: missing canonical link`);

  // 3. Check meta description
  if (!/<meta\s+name="description"/i.test(html)) errors.push(`${rel}: missing meta description`);

  // 4. Validate JSON-LD blocks parse cleanly
  const ldMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  for (const m of ldMatches) {
    try {
      JSON.parse(m[1]);
    } catch (e) {
      errors.push(`${rel}: invalid JSON-LD (${e.message})`);
    }
  }

  // 5. Check all <img> tags have alt
  const imgTags = [...html.matchAll(/<img\b([^>]*)>/gi)];
  for (const m of imgTags) {
    if (!/\balt\s*=/i.test(m[1])) {
      errors.push(`${rel}: <img> missing alt attribute -> ${m[0]}`);
    }
  }

  // 6. Check internal links/assets resolve on disk (skip external http(s), mailto, data:, #hash)
  const attrMatches = [...html.matchAll(/\b(?:href|src)="([^"]+)"/gi)];
  for (const m of attrMatches) {
    const val = m[1];
    if (
      val.startsWith("http://") ||
      val.startsWith("https://") ||
      val.startsWith("mailto:") ||
      val.startsWith("data:") ||
      val.startsWith("#") ||
      val.startsWith("javascript:")
    ) {
      continue;
    }
    const clean = val.split("#")[0].split("?")[0];
    if (!clean) continue;
    const diskRel = clean.startsWith("/") ? clean.slice(1) : path.posix.join(path.posix.dirname(rel), clean);
    let target = path.join(ROOT, diskRel);
    if (fs.existsSync(target) && fs.statSync(target).isDirectory()) {
      target = path.join(target, "index.html");
    }
    if (!fs.existsSync(target)) {
      errors.push(`${rel}: broken local ref "${val}" -> ${target}`);
    }
  }

  // 7. Sitemap check
  if (!sitemapLocs.includes(route)) {
    errors.push(`${rel}: route "${route}" missing from sitemap.xml`);
  }

  stats.push({ rel, route, h1Count, jsonLd: ldMatches.length });
}

console.table(stats);
if (errors.length) {
  console.error("AUDIT FAILURES:");
  for (const e of errors) console.error(" -", e);
  process.exit(1);
}
console.log(`Static HTML/SEO/Link audit PASSED across all ${files.length} HTML files.`);
