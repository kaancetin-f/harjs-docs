import type { MetadataRoute } from "next";
import { getDoc, getDocSlugs } from "@/lib/docs";
import { FRAMEWORKS } from "@/lib/framework";
import { lastModified } from "@/lib/last-modified";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const docs = FRAMEWORKS.flatMap((framework) => getDocSlugs(framework).map((slug) => getDoc(framework, slug)))
    // Hazırlanan bileşenlerin yer tutucu sayfaları ve ortak sayfaların React dışındaki kopyaları arama motoruna verilmez.
    .filter((doc) => doc !== null)
    .filter((doc) => !doc.comingSoon && !(doc.shared && !doc.href.startsWith("/docs/react/")))
    .map((doc) => ({
      url: `${SITE_URL}${doc.href}`,
      lastModified: lastModified(sourcesOf(doc.shared ? "shared" : doc.href.split("/")[2], doc.slug)),
      changeFrequency: "weekly" as const,
      priority: doc.slug === "" ? 0.9 : 0.8,
    }));

  const home = lastModified(["app/page.tsx", "components/landing-catalog.tsx", "components/hero-showcase.tsx"]);
  return [{ url: SITE_URL, lastModified: home, changeFrequency: "weekly", priority: 1 }, ...docs];
}

/** Sayfanın metni ve örnekleri; biri değişince sayfa değişmiş sayılır. */
const sourcesOf = (folder: string, slug: string) => [
  `content/${folder}/${slug || "index"}.mdx`,
  `content/${folder}/${slug}/index.mdx`,
  ...(slug.startsWith("components/") ? [`components/demos/${folder}/${slug.replace("components/", "")}/`] : []),
];
