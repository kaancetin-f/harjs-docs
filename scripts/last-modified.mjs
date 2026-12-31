/**
 * Sayfaların son değişiklik tarihini git geçmişinden okuyup lib/last-modified.json dosyasına yazar;
 * site haritası (app/sitemap.ts) bu tarihleri kullanır. Docker'a .git girmediği için image derlenmeden önce çalışır.
 */
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8", maxBuffer: 1 << 28 });

let shallow = true;
try {
  shallow = git("rev-parse", "--is-shallow-repository").trim() === "true";
} catch {
  // git yok (Docker): önceden üretilen dosya varsa olduğu gibi kalır
}

// Eksik geçmişte her dosya son commit'in tarihini alır; yanlış tarih vermektense hiç yazılmaz
if (!shallow) {
  const dates = {};
  let date = "";
  for (const line of git("-c", "core.quotePath=false", "log", "--format=@%cI", "--name-only", "--", "content", "components", "app").split("\n")) {
    if (line.startsWith("@")) date = line.slice(1);
    else if (line) dates[line] ??= date;
  }
  writeFileSync(new URL("../lib/last-modified.json", import.meta.url), `${JSON.stringify(dates)}\n`);
}
