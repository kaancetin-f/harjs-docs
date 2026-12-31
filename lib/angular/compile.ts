/**
 * Bir Angular örneğini, `require` ile çalıştırılabilen CommonJS koduna çevirir.
 * Şablonu Angular'ın kendi derleyicisi çalışma anında derler; burada yalnız TypeScript ve dekoratör yazımı çözülür.
 * Sayfa üretilirken sunucuda, Code sekmesinde düzenleme yapılınca tarayıcıda çalışır.
 */
import { transform } from "sucrase";

const DECORATOR = /^@Component\s*\(/m;
const CLASS_NAME = /^\s*(?:export\s+)?(?:default\s+)?class\s+([\w$]+)/;

/** `open` konumundaki parantezin kapandığı yeri bulur; metin ve açıklama içindeki parantezler sayılmaz. */
function findClosing(source: string, open: number): number {
  let depth = 0;

  for (let index = open; index < source.length; index++) {
    const char = source[index];

    if (char === "'" || char === '"' || char === "`") {
      index++;
      while (index < source.length && source[index] !== char) index += source[index] === "\\" ? 2 : 1;
    } else if (source.startsWith("//", index)) {
      index = source.indexOf("\n", index);
      if (index === -1) break;
    } else if (source.startsWith("/*", index)) {
      index = source.indexOf("*/", index) + 1;
      if (index === 0) break;
    } else if (char === "(") {
      depth++;
    } else if (char === ")" && --depth === 0) {
      return index;
    }
  }

  throw new Error("The @Component decorator is not closed.");
}

export function compileAngular(source: string): string {
  const calls: string[] = [];
  let code = source;

  // Tarayıcılar dekoratör yazımını tanımaz: `@Component(meta) class X` → `class X`, sonda `Component(meta)(X)`
  for (let match = DECORATOR.exec(code); match; match = DECORATOR.exec(code)) {
    const open = match.index + match[0].length - 1;
    const close = findClosing(code, open);
    const rest = code.slice(close + 1);
    const name = CLASS_NAME.exec(rest)?.[1];
    if (!name) throw new Error("@Component must be followed by a class.");

    // Seçici verilmezse Angular aynı yapıdaki örneklere aynı kimliği üretir ve konsola uyarı yazar
    const meta = code.slice(open, close + 1).replace(/^\(\s*\{(?!\s*selector)/, `({ selector: "ng-component, demo-${name.toLowerCase()}",`);
    calls.push(`Component${meta}(${name});`);
    code = code.slice(0, match.index) + rest;
  }

  if (calls.length === 0) throw new Error("This example does not define a component.");
  return transform(`${code}\n${calls.join("\n")}\n`, { transforms: ["typescript", "imports"], production: true }).code;
}
