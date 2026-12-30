import type { MetadataRoute } from "next";
import { getDoc, getDocSlugs } from "@/lib/docs";
import { FRAMEWORKS } from "@/lib/framework";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const docs = FRAMEWORKS.flatMap((framework) => getDocSlugs(framework).map((slug) => getDoc(framework, slug)))
    // Hazırlanan bileşenlerin yer tutucu sayfaları ve ortak sayfaların Vue kopyaları arama motoruna verilmez.
    .filter((doc) => doc !== null)
    .filter((doc) => !doc.comingSoon && !(doc.shared && doc.href.startsWith("/docs/vue/")))
    .map((doc) => ({
      url: `${SITE_URL}${doc.href}`,
      changeFrequency: "weekly" as const,
      priority: doc.slug === "" ? 0.9 : 0.8,
    }));

  return [{ url: SITE_URL, changeFrequency: "weekly", priority: 1 }, ...docs];
}
