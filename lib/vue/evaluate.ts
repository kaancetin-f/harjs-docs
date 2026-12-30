import type { Component } from "vue";

/** `compileVue` çıktısını çalıştırır; örnekler yalnız `modules` içindeki paketleri import edebilir. */
export function evaluateVue(code: string, modules: Record<string, unknown>): Component {
  const exports: { default?: Component } = {};
  const require = (id: string) => {
    if (id in modules) return modules[id];
    throw new Error(`Cannot import "${id}" in this example.`);
  };

  new Function("require", "exports", code)(require, exports);
  if (!exports.default) throw new Error("This example does not export a component.");
  return exports.default;
}
