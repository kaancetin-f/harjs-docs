/**
 * Docs content loader. Frontmatter and heading ids are local helpers
 * (`frontmatter.ts`, `slug.ts`) so we do not depend on gray-matter / github-slugger.
 *
 * content/<framework>/ yalnız o framework'ün, content/shared/ ikisinin de sayfalarıdır.
 */
import fs from "node:fs";
import path from "node:path";
import { docHref, type Framework } from "@/lib/framework";
import { parseFrontmatter } from "@/lib/frontmatter";
import { Slugger } from "@/lib/slug";

const CONTENT_DIR = path.join(process.cwd(), "content");

export type Doc = {
  slug: string;
  title: string;
  description?: string;
  href: string;
  content: string;
  /** Sayfa yalnızca React'te var; bileşen Vue paketine henüz eklenmedi. */
  comingSoon: boolean;
  /** İki framework'te aynı dosyadan gelir (content/shared). */
  shared: boolean;
};

function walk(dir: string, base: string[] = []): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (entry.name.startsWith(".")) return [];
    if (entry.isDirectory()) return walk(path.join(dir, entry.name), [...base, entry.name]);
    if (!entry.name.endsWith(".mdx")) return [];
    const name = entry.name.replace(/\.mdx$/, "");
    return [(name === "index" ? base : [...base, name]).join("/")];
  });
}

const slugsOf = (folder: Framework | "shared") => walk(path.join(CONTENT_DIR, folder));

/** React'te olup Vue'da henüz sayfası olmayan bileşenler. */
export function getComingSoonSlugs(framework: Framework): string[] {
  if (framework === "react") return [];
  const own = new Set(slugsOf(framework));
  return slugsOf("react").filter((slug) => !own.has(slug));
}

export function getDocSlugs(framework: Framework): string[] {
  return [...slugsOf(framework), ...slugsOf("shared"), ...getComingSoonSlugs(framework)];
}

function readDoc(folder: Framework | "shared", slug: string): string | null {
  const base = path.join(CONTENT_DIR, folder, slug);
  const file = [`${base}.mdx`, path.join(base, "index.mdx")].find((candidate) => fs.existsSync(candidate));
  return file ? fs.readFileSync(file, "utf8") : null;
}

export function getDoc(framework: Framework, slug: string): Doc | null {
  const own = readDoc(framework, slug);
  const shared = own === null ? readDoc("shared", slug) : null;
  const raw = own ?? shared ?? readDoc("react", slug);
  if (raw === null) return null;

  const comingSoon = own === null && shared === null;
  const { data, content } = parseFrontmatter(raw);

  return {
    slug,
    title: String(data.title ?? slug.split("/").at(-1) ?? "Docs"),
    description: data.description ? String(data.description) : undefined,
    href: docHref(framework, slug),
    content: comingSoon ? "" : content,
    comingSoon,
    shared: shared !== null,
  };
}

export function extractToc(markdown: string) {
  const headingRegex = /^(#{2,4})\s+(.+)$/gm;
  const items: { id: string; text: string; level: number }[] = [];
  const slugs = new Slugger();
  let match: RegExpExecArray | null;

  while ((match = headingRegex.exec(markdown))) {
    const level = match[1].length;
    const text = match[2].replace(/`/g, "").trim();
    const id = slugs.slug(text);
    items.push({ id, text, level });
  }

  return items;
}
