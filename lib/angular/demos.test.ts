import "@angular/compiler";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { mock, test } from "node:test";
import * as Core from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import type { BootstrapContext } from "@angular/platform-browser";
import { provideServerRendering, renderApplication } from "@angular/platform-server";
import * as AngularUI from "@harjs/angular-ui";
import { compileAngular } from "./compile.ts";
import { evaluateAngular } from "./evaluate.ts";

const DEMOS = new URL("../../components/demos/angular/", import.meta.url);
const CONTENT = new URL("../../content/angular/", import.meta.url);
const MODULES = { "@angular/core": Core, "@harjs/angular-ui": AngularUI };

const listFiles = (dir: URL, extension: string) =>
  readdirSync(dir, { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith(extension))
    .map((file) => file.replaceAll("\\", "/"));

const demos = listFiles(DEMOS, ".ts");
const pages = listFiles(CONTENT, ".mdx").map((file) => readFileSync(new URL(file, CONTENT), "utf8"));

async function render(source: string) {
  const Demo = evaluateAngular(compileAngular(source), MODULES);
  const errors: unknown[] = [];
  const providers = [
    provideServerRendering(),
    { provide: Core.ErrorHandler, useValue: { handleError: (error: unknown) => errors.push(error) } },
  ];
  const html = await renderApplication(
    (context: BootstrapContext) => bootstrapApplication(Demo, { providers }, context),
    { document: "<ng-component></ng-component>" },
  );
  assert.deepEqual(errors, []);
  return /<ng-component[^>]*>([\s\S]*)<\/ng-component>/.exec(html)?.[1] ?? "";
}

// Paket güncellenince bozulan örnek, siteye çıkmadan burada yakalanır.
for (const file of demos) {
  test(`${file} derlenir ve uyarısız render olur`, async () => {
    // Angular bilinmeyen eleman ve input'u hata fırlatmadan console.error ile bildirir
    const consoleError = mock.method(console, "error", () => {});
    const consoleWarn = mock.method(console, "warn", () => {});
    mock.method(console, "log", () => {});
    try {
      assert.notEqual(await render(readFileSync(new URL(file, DEMOS), "utf8")), "");
      const messages = [...consoleError.mock.calls, ...consoleWarn.mock.calls]
        .map((call) => call.arguments.join(" "))
        // Node'un kendi uyarıları örnekle ilgili değildir
        .filter((message) => !message.startsWith("(node:"));
      assert.deepEqual(messages, []);
    } finally {
      mock.restoreAll();
    }
  });
}

test("her örnek bir sayfada kullanılır", () => {
  const used = new Set(pages.flatMap((page) => [...page.matchAll(/<Example file="([^"]+)"/g)].map((match) => match[1])));
  assert.deepEqual(demos.map((file) => file.replace(/\.ts$/, "")).filter((file) => !used.has(file)), []);
});

test("örnek dışı import açıklayıcı hata verir", () => {
  const code = compileAngular(
    'import { Component } from "@angular/core";\nimport x from "lodash";\n\n@Component({ template: "" })\nexport class Demo {\n  x = x;\n}',
  );
  assert.throws(() => evaluateAngular(code, MODULES), /Cannot import "lodash"/);
});

test("metin ve açıklama içindeki parantezler dekoratörü kapatmaz", async () => {
  const html = await render(
    'import { Component } from "@angular/core";\n\n@Component({\n  // :) açıklama\n  template: `<p>a) b</p>`,\n})\nexport class Demo {}',
  );
  assert.match(html, /<p>a\) b<\/p>/);
});

test("dekoratörsüz örnek açıklayıcı hata verir", () => {
  assert.throws(() => compileAngular("export class Demo {}"), /does not define a component/);
});
