import "@/styles/vue.css";
import { DocsPage, docsMetadata, docsStaticParams, type DocsPageProps } from "@/components/docs-page";
import { vueMdxComponents } from "@/components/mdx-vue";

export const generateStaticParams = () => docsStaticParams("vue");
export const generateMetadata = (props: DocsPageProps) => docsMetadata("vue", props);

export default function VueDocsPage(props: DocsPageProps) {
  return <DocsPage framework="vue" components={vueMdxComponents} {...props} />;
}
