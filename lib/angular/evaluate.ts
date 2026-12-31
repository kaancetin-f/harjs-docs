import type { Type } from "@angular/core";

/** `compileAngular` çıktısını çalıştırır; örnekler yalnız `modules` içindeki paketleri import edebilir. */
export function evaluateAngular(code: string, modules: Record<string, unknown>): Type<unknown> {
  const exports: Record<string, unknown> = {};
  const require = (id: string) => {
    if (id in modules) return modules[id];
    throw new Error(`Cannot import "${id}" in this example.`);
  };

  new Function("require", "exports", code)(require, exports);
  const Demo = Object.values(exports).find((value) => typeof value === "function");
  if (!Demo) throw new Error("This example does not export a component.");
  return Demo as Type<unknown>;
}
