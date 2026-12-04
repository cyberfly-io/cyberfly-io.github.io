import { buildCorePages } from "./pages-core.mjs";
import { buildDevPages } from "./pages-dev.mjs";
import { buildEcoPages } from "./pages-eco.mjs";

buildCorePages();
buildDevPages();
buildEcoPages();
console.log("All CyberFly redesigned pages built successfully.");
