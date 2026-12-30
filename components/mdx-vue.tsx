/**
 * Vue sayfalarının MDX bileşenleri. Vue demoları kaydedilmez; MDX dosya yolunu verir:
 * `<Example file="form/button/basic" />` → `components/demos/vue/form/button/basic.vue`
 */
import { sharedMdxComponents } from "@/components/mdx-shared";
import { VueExample } from "@/components/vue-example";

export const vueMdxComponents = {
  ...sharedMdxComponents,
  Example: VueExample,
};
