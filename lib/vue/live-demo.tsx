/** Code sekmesinde düzenlenen Vue örneğini derler. Derleyici büyük olduğu için ilk düzenlemede yüklenir. */
import type { ComponentType } from "react";
import { VuePreview } from "@/components/vue-preview";

export async function compileLiveVueDemo(source: string): Promise<ComponentType> {
  const { compileVue } = await import("@/lib/vue/compile");
  const code = compileVue(source);
  const LiveVueDemo = () => <VuePreview code={code} />;
  return LiveVueDemo;
}
