import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { FRAMEWORK_INFO, type Framework } from "./framework.ts";
import { parseFrontmatter } from "./frontmatter.ts";

const CONTENT_DIR = path.join(process.cwd(), "content");
const pages = fs
  .readdirSync(CONTENT_DIR, { recursive: true, encoding: "utf8" })
  .filter((file) => file.endsWith(".mdx"));

/** Google bundan uzun açıklamayı keser. */
const MAX_LENGTH = 165;

test("her sayfanın arama sonucuna sığan bir açıklaması var", () => {
  const problems = pages.filter((file) => {
    const { title = "", description = "" } = parseFrontmatter(fs.readFileSync(path.join(CONTENT_DIR, file), "utf8")).data;
    const [framework, folder] = file.split(path.sep);
    // Bileşen sayfalarında başa framework ve paket adı eklenir (lib/seo.ts → docDescription)
    const info = folder === "components" ? FRAMEWORK_INFO[framework as Framework] : undefined;
    const prefix = info ? `${title} for ${info.label} (${info.package}). ` : "";
    return description.length === 0 || prefix.length + description.length > MAX_LENGTH;
  });
  assert.deepEqual(problems, []);
});
