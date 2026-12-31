/**
 * Angular sayfalarının MDX bileşenleri. Angular demoları kaydedilmez; MDX dosya yolunu verir:
 * `<Example file="form/button/basic" />` → `components/demos/angular/form/button/basic.ts`
 */
import { AngularExample } from "@/components/angular-example";
import { sharedMdxComponents } from "@/components/mdx-shared";

export const angularMdxComponents = {
  ...sharedMdxComponents,
  Example: AngularExample,
};
