import type { Metadata } from "next";
import type { Doc } from "@/lib/docs";
import { docHref, FRAMEWORK_INFO, type Framework } from "@/lib/framework";
import { getDocCategory } from "@/lib/navigation";
import { SITE_URL } from "@/lib/site";

export const SITE_NAME = "HarJS";

const OG_IMAGE = { url: "/og.png", width: 1200, height: 630, alt: "HarJS: UI components for React, Vue, Angular and React Native" };

/** Sayfanın paylaşım önizlemesi. Next üst sayfanın openGraph alanını birleştirmez, bu yüzden her sayfa tümünü verir. */
export function socialMetadata(title: string, description: string, url: string): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: { type: "website", siteName: SITE_NAME, locale: "en_US", title, description, url, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}

/** Aynı bileşenin dört framework'teki sayfası arama sonucunda ayırt edilsin diye adı ve paketi başta yazılır. */
export function docTitle(framework: Framework, doc: Doc): string {
  const { label } = FRAMEWORK_INFO[framework];
  if (doc.shared) return `${doc.title} · Foundations`;
  // Framework'ün giriş sayfası, bileşen kütüphanesi arayanın yazdığı adla başlar
  if (doc.slug === "") return `${label} UI components · ${doc.title}`;
  return doc.slug.startsWith("components/") ? `${label} ${doc.title} component` : `${doc.title} · ${label}`;
}

export function docDescription(framework: Framework, doc: Doc): string | undefined {
  if (!doc.description || !doc.slug.startsWith("components/")) return doc.description;
  const { label, package: name } = FRAMEWORK_INFO[framework];
  return `${doc.title} for ${label} (${name}). ${doc.description}`;
}

/** Google'ın arama sonucunda adres yerine gösterdiği sayfa yolu. */
export function breadcrumbJsonLd(framework: Framework, doc: Doc) {
  const { label } = FRAMEWORK_INFO[framework];
  const category = getDocCategory(doc.slug);
  // Kategorinin kendi sayfası olmadığı için yolda yer almaz
  const items = [
    { name: SITE_NAME, url: SITE_URL },
    { name: label, url: `${SITE_URL}${docHref(framework)}` },
    ...(category ? [{ name: doc.title, url: `${SITE_URL}${doc.href}` }] : []),
  ];

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export const WEBSITE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  alternateName: "HarJS UI",
  url: SITE_URL,
};
