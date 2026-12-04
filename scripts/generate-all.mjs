import fs from "node:fs";
import path from "node:path";
import { ROOT, routes } from "./render-site.mjs";
import { buildCorePages, buildOperatorPages } from "./pages-core.mjs";
import { buildDevPages } from "./pages-dev.mjs";
import { buildEcoPages } from "./pages-eco.mjs";
import { platformPages } from "./pages-platform.mjs";

buildCorePages();
buildDevPages();
buildEcoPages();
buildOperatorPages();
platformPages();
const urls = [
  ...new Set([...routes, "/balance.html", "/privacy_policy.html"]),
].sort();
fs.writeFileSync(
  path.join(ROOT, "sitemap.xml"),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls
      .map((url) => "  <url><loc>https://cyberfly.io" + url + "</loc></url>")
      .join("\n") +
    "\n</urlset>\n",
);
console.log("Built " + urls.length + " public routes.");
