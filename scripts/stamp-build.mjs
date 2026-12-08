// The bundled stylesheet is minified, so its source stamp would be stripped.
// Keep the Hallmark stamp as the first line of every built CSS file.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dir = "dist/assets";
for (const name of readdirSync(dir)) {
  if (!name.endsWith(".css")) continue;
  const file = join(dir, name);
  const css = readFileSync(file, "utf8");
  if (/^\/\*\s*Hallmark/.test(css)) continue;
  const stamp = `/* Hallmark · theme: EmberAI (by request) · genre: modern-minimal · source: pinned · job: sign up
   · nav: wordmark, six links, one ember action · footer: oversized mast over two link groups
   · hero: split with settled invoice record · signature: ember flame on the paid row
   · posture: committed · surface: toned · copy: verbatim */
`;
  writeFileSync(file, stamp + css);
}
