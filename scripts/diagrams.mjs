// Orthographic network drawing. Every building uses the same two ground axes.
const colors = ["#68dfc6", "#a8a2f8", "#7cc1ec", "#e7ae79"];
function block(x, y, w, h, color) {
  const d = w * 0.48;
  return `<g transform="translate(${x} ${y})" stroke="${color}" stroke-width="1.15" stroke-linejoin="round">
    <path fill="#132d3c" d="M0 0l${w} ${d}v${-h}l${-w} ${-d}z"/>
    <path fill="#0e2132" d="M${w} ${d}l${w} ${-d}v${-h}l${-w} ${d}z"/>
    <path fill="#203a4b" d="M0 ${-h}l${w} ${-d} ${w} ${d} ${-w} ${d}z"/>
    ${Array.from({ length: Math.floor(h / 8) }, (_, i) => `<path opacity=".6" d="M4 ${-5 - i * 8}l${w - 8} ${(w - 8) * 0.48}"/>`).join("")}</g>`;
}
const pieces = [
  [71, 112, 22, 31, 0, "CPU"],
  [215, 68, 24, 38, 1, "GPU"],
  [382, 127, 22, 27, 2, "DESKTOP"],
  [377, 238, 21, 39, 3, "BLOB"],
  [231, 285, 15, 10, 2, "MOBILE"],
  [65, 232, 17, 13, 1, "ARM"],
];
export function mesh() {
  return `<figure class="mesh"><svg viewBox="0 0 470 325" role="img" aria-label="A gateway connected to CPU, GPU, desktop, storage, mobile and ARM peers"><defs><pattern id="lattice" width="40" height="20" patternUnits="userSpaceOnUse"><path d="M0 0L40 20M40 0L0 20" fill="none" stroke="#264259" stroke-width=".55"/></pattern></defs><rect width="470" height="325" fill="url(#lattice)"/>${pieces.map(([x, y, w, h, c, label]) => `<path class="route-line" d="M237 170 L${(237 + x + w) / 2} ${170 + (237 - x - w) * 0.24} L${x + w} ${y}" fill="none" stroke="${colors[c]}" stroke-dasharray="4 4"/>${block(x, y, w, h, colors[c])}<text x="${x + w}" y="${y + 25}" text-anchor="middle">${label}</text>`).join("")}${block(202, 170, 35, 16, colors[0])}${block(206, 151, 31, 14, colors[0])}${block(211, 133, 26, 11, colors[0])}</svg><figcaption>Network topology <span>Conceptual diagram</span></figcaption></figure>`;
}
export function illustration(key) {
  const i = ["ai", "compute", "database", "storage"].indexOf(key),
    c = colors[i];
  const groups = [
    [
      [70, 85, 23, 9],
      [76, 72, 17, 8],
      [81, 61, 12, 6],
    ],
    [
      [37, 85, 21, 18],
      [94, 65, 21, 18],
      [113, 103, 21, 18],
    ],
    [
      [74, 88, 23, 8],
      [74, 76, 23, 8],
      [74, 64, 23, 8],
    ],
    [
      [35, 87, 16, 15],
      [83, 59, 16, 15],
      [131, 87, 16, 15],
    ],
  ][i];
  if (key === "compute") {
    return `<svg class="product-art" viewBox="0 0 200 118" role="img" aria-label="Four separate MicroVMs on two physical hosts">${block(20, 72, 31, 13, c)}${block(105, 72, 31, 13, c)}${[28, 51, 113, 136].map((x, i) => block(x, 56 + (i % 2) * 10, 10, 10, c)).join("")}<g fill="#d6d4ea" font-size="8" font-family="monospace"><text x="36" y="100">HOST A</text><text x="122" y="100">HOST B</text></g></svg>`;
  }
  if (key === "storage") {
    return `<svg class="product-art" viewBox="0 0 200 118" role="img" aria-label="Two peers transfer and verify the same content-addressed blob"><path class="route-line" d="M42 70L92 46L154 76" fill="none" stroke="${c}" stroke-dasharray="4 4"/>${block(25, 75, 17, 17, c)}${block(138, 75, 17, 17, c)}<g fill="#e6d6c7" font-family="monospace" text-anchor="middle" font-size="8"><text x="96" y="37">BLAKE3</text><text x="42" y="101">PEER A</text><text x="155" y="101">PEER B</text></g></svg>`;
  }
  return `<svg class="product-art" viewBox="0 0 200 118" role="img" aria-label="${["Layered inference processor", "Independent hosts with isolated VM allocations", "Stacked database records", "Content blocks shared between peers"][i]}"><path d="M15 93l82-40 88 42M48 105l83-40M27 79l91 44" stroke="${c}" opacity=".35" fill="none"/>${groups.map((g) => block(...g, c)).join("")}</svg>`;
}
