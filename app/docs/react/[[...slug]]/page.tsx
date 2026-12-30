import "@/styles/react.css";
import { DocsPage, docsMetadata, docsStaticParams, type DocsPageProps } from "@/components/docs-page";
import { reactMdxComponents } from "@/components/mdx-react";

export const generateStaticParams = () => docsStaticParams("react");
export const generateMetadata = (props: DocsPageProps) => docsMetadata("react", props);

export default function ReactDocsPage(props: DocsPageProps) {
  return <DocsPage framework="react" components={reactMdxComponents} {...props} />;
}
