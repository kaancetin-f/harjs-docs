/**
 * Bir `.vue` dosyasını, `require` ile çalıştırılabilen CommonJS koduna çevirir.
 * Sayfa üretilirken sunucuda, Code sekmesinde düzenleme yapılınca tarayıcıda çalışır.
 */
import { compileScript, parse } from "@vue/compiler-sfc";
import { transform } from "sucrase";

const ID = "demo";

export function compileVue(source: string, filename = "Demo.vue"): string {
  // Yalnız <template> içeren örnekler de aynı yoldan derlensin
  const input = /<script\b/.test(source) ? source : `<script setup>/* */</script>\n${source}`;
  const { descriptor, errors } = parse(input, { filename });
  if (errors.length > 0) throw errors[0];

  const { content } = compileScript(descriptor, {
    id: ID,
    isProd: true,
    inlineTemplate: true,
    templateOptions: { compilerOptions: { mode: "module" } },
  });

  return transform(content, { transforms: ["typescript", "imports"], production: true }).code;
}
