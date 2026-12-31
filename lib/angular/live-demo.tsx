/** Code sekmesinde düzenlenen Angular örneğini derler. Derleyici ilk düzenlemede yüklenir. */
import type { ComponentType } from "react";
import { AngularPreview } from "@/components/angular-preview";

export async function compileLiveAngularDemo(source: string): Promise<ComponentType> {
  const { compileAngular } = await import("@/lib/angular/compile");
  const code = compileAngular(source);
  const LiveAngularDemo = () => <AngularPreview code={code} />;
  return LiveAngularDemo;
}
