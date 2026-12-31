import fs from "node:fs";
import path from "node:path";

/** Git'ten okunan tarihler (scripts/last-modified.mjs). Dosya üretilmediyse tarih verilmez. */
function readDates(): Record<string, string> {
  const file = path.join(process.cwd(), "lib/last-modified.json");
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {};
}

/** Verilen dosyaların ve "/" ile biten klasörlerin en son değiştiği tarih. */
export function lastModified(sources: string[], dates = readDates()): Date | undefined {
  const times = Object.entries(dates)
    .filter(([file]) => sources.some((source) => (source.endsWith("/") ? file.startsWith(source) : file === source)))
    .map(([, date]) => Date.parse(date));
  return times.length > 0 ? new Date(Math.max(...times)) : undefined;
}
