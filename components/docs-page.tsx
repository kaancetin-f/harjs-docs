import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote, type MDXRemoteProps } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { DocsShell } from "@/components/shell";
import { Playground } from "@/components/ds/playground";
import { DesignGuidelines, getDesignEntry } from "@/components/ds/guidelines";
import { PLAYGROUND_SLUGS } from "@/lib/playground-slugs";
import { extractToc, getComingSoonSlugs, getDoc, getDocSlugs } from "@/lib/docs";
import { docHref, FRAMEWORK_INFO, type Framework } from "@/lib/framework";
import { getDocCategory } from "@/lib/navigation";
import { remarkExampleDemoName } from "@/lib/remark-example-demo";
import { rehypeHeadingIds } from "@/lib/slug";

/** app/docs/react ve app/docs/vue sayfalarının ortak gövdesi. */
export type DocsPageProps = {
  params: Promise<{ slug?: string[] }>;
};

export const docsStaticParams = (framework: Framework) =>
  getDocSlugs(framework).map((slug) => ({ slug: slug ? slug.split("/") : [] }));

export async function docsMetadata(framework: Framework, { params }: DocsPageProps): Promise<Metadata> {
  const { slug = [] } = await params;
  const doc = getDoc(framework, slug.join("/"));
  if (!doc) return {};

  return {
    title: `${doc.title} · ${FRAMEWORK_INFO[framework].label}`,
    description: doc.description,
    robots: doc.comingSoon ? { index: false } : undefined,
    // Ortak sayfaların iki adresi var; arama motoruna React adresi bildirilir
    alternates: { canonical: doc.shared ? docHref("react", doc.slug) : doc.href },
  };
}

export async function DocsPage({
  framework,
  components,
  params,
}: DocsPageProps & { framework: Framework; components: MDXRemoteProps["components"] }) {
  const { slug = [] } = await params;
  const doc = getDoc(framework, slug.join("/"));
  if (!doc) notFound();

  // TOC ids must match rehypeHeadingIds so in-page links land on the heading.
  const toc = extractToc(doc.content);
  const isComponent = doc.slug.startsWith("components/");
  const componentSlug = doc.slug.replace(/^components\//, "");
  const design = isComponent ? getDesignEntry(componentSlug) : undefined;
  // Component Options paneli React bileşenlerini render eder
  const hasPlayground =
    framework === "react" && isComponent && (PLAYGROUND_SLUGS as readonly string[]).includes(componentSlug);

  // Tüm bileşen sayfaları aynı sırayla başlar: önizleme (Playground ya da Usage örneği),
  // ardından When to use ve diğer yönergeler, sonra Import ve geri kalan bölümler.
  const sections = isComponent ? orderComponentSections(doc.content) : { head: doc.content, tail: "" };
  const renderMdx = (source: string) => (
    <MDXRemote
      source={source}
      components={components}
      options={{
        mdxOptions: {
          remarkPlugins: [remarkGfm, remarkExampleDemoName],
          rehypePlugins: [rehypeHeadingIds],
        },
      }}
    />
  );

  return (
    <DocsShell
      framework={framework}
      slug={doc.slug}
      comingSoon={getComingSoonSlugs(framework)}
      toc={toc}
      figma={design?.figma ?? undefined}
    >
      <header className="doc-header">
        <div className="doc-kicker">{getDocCategory(doc.slug) ?? "Documentation"}</div>
        <h1 className="doc-title">{doc.title}</h1>
        {doc.description ? <p className="doc-desc">{doc.description}</p> : null}
      </header>

      {doc.comingSoon ? (
        <div className="doc-coming-soon">
          <strong>{doc.title} is not in the Vue package yet.</strong>
          <p>
            <code>{FRAMEWORK_INFO[framework].package}</code> follows the React package component by component. Until
            this one ships, the React page shows how it looks and behaves.
          </p>
          <Link href={docHref("react", doc.slug)}>Open {doc.title} for React</Link>
        </div>
      ) : (
        <>
          {hasPlayground ? <Playground slug={componentSlug} /> : null}

          <div className="prose">{renderMdx(sections.head)}</div>

          {isComponent ? <DesignGuidelines slug={componentSlug} /> : null}

          {sections.tail ? <div className="prose">{renderMdx(sections.tail)}</div> : null}
        </>
      )}
    </DocsShell>
  );
}

/** MDX'i "## " başlıklarından böler: giriş + Usage (+ When to use) önde, Import ve diğer bölümler yönergelerden sonra. */
function orderComponentSections(content: string): { head: string; tail: string } {
  const starts = [...content.matchAll(/^## .*$/gm)].map((match) => match.index ?? 0);
  if (starts.length === 0) return { head: content, tail: "" };

  const preamble = content.slice(0, starts[0]);
  const blocks = starts.map((start, index) => content.slice(start, starts[index + 1] ?? content.length));
  const isUsage = (block: string) => /^## Usage\b/.test(block);
  // Sayfanın kendi "When to use" bölümü de yönergeler gibi örnekten hemen sonra gelir
  const isGuidance = (block: string) => /^## When (not )?to use\b/.test(block);
  const usage = blocks.filter(isUsage);
  const guidance = blocks.filter(isGuidance);
  const rest = blocks.filter((block) => !isUsage(block) && !isGuidance(block));

  return { head: preamble + usage.join("") + guidance.join(""), tail: rest.join("") };
}
