import "@/styles/angular.css";
import { DocsPage, docsMetadata, docsStaticParams, type DocsPageProps } from "@/components/docs-page";
import { angularMdxComponents } from "@/components/mdx-angular";

export const generateStaticParams = () => docsStaticParams("angular");
export const generateMetadata = (props: DocsPageProps) => docsMetadata("angular", props);

export default function AngularDocsPage(props: DocsPageProps) {
  return <DocsPage framework="angular" components={angularMdxComponents} {...props} />;
}
