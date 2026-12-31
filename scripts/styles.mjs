/**
 * Paketlerin styles.css dosyasından core (reset + token) satırı çıkarılmış bileşen CSS'ini üretir.
 * Core, app/layout.tsx'te sitenin kendi CSS'inden önce bir kez yüklenir; sonra ikinci kez gelirse
 * brand.css'teki turuncu Brand değerlerini ezer.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
mkdirSync(new URL("styles/", root), { recursive: true });

for (const framework of ["react", "vue", "angular"]) {
  const dist = `node_modules/@harjs/${framework}-ui/dist`;
  const css = readFileSync(new URL(`${dist}/styles.css`, root), "utf8")
    .split("\n")
    .filter((line) => line && !line.includes("/core/har-core.css"))
    .map((line) => line.replace('"./', `"../${dist}/`))
    .join("\n");

  writeFileSync(new URL(`styles/${framework}.css`, root), `/* scripts/styles.mjs üretir, elle düzenlenmez. */\n${css}\n`);
}
