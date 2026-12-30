import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import * as Vue from "vue";
import { renderToString } from "vue/server-renderer";
import * as VueUI from "@harjs/vue-ui";
import { compileVue } from "./compile.ts";
import { evaluateVue } from "./evaluate.ts";

const DEMOS = new URL("../../components/demos/vue/", import.meta.url);
const CONTENT = new URL("../../content/vue/", import.meta.url);

const listFiles = (dir: URL, extension: string) =>
  readdirSync(dir, { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith(extension))
    .map((file) => file.replaceAll("\\", "/"));

const demos = listFiles(DEMOS, ".vue");
const pages = listFiles(CONTENT, ".mdx").map((file) => readFileSync(new URL(file, CONTENT), "utf8"));

// Paket güncellenince bozulan örnek, siteye çıkmadan burada yakalanır.
for (const file of demos) {
  test(`${file} derlenir ve uyarısız render olur`, async () => {
    const source = readFileSync(new URL(file, DEMOS), "utf8");
    const Demo = evaluateVue(compileVue(source, file), { vue: Vue, "@harjs/vue-ui": VueUI });
    const app = Vue.createSSRApp({
      render: () =>
        Vue.h(VueUI.LoadingProvider, null, () => Vue.h(VueUI.NotificationProvider, null, () => Vue.h(Demo))),
    });
    const warnings: string[] = [];
    app.config.warnHandler = (message) => warnings.push(message);

    assert.notEqual(await renderToString(app), "");
    assert.deepEqual(warnings, []);
  });
}

test("her örnek bir sayfada kullanılır", () => {
  const used = new Set(pages.flatMap((page) => [...page.matchAll(/<Example file="([^"]+)"/g)].map((match) => match[1])));
  assert.deepEqual(demos.map((file) => file.replace(/\.vue$/, "")).filter((file) => !used.has(file)), []);
});

test("örnek dışı import açıklayıcı hata verir", () => {
  const code = compileVue('<script setup>\nimport x from "lodash";\n</script>\n<template>{{ x }}</template>');
  assert.throws(() => evaluateVue(code, { vue: Vue }), /Cannot import "lodash"/);
});

test("yalnız template içeren örnek derlenir", () => {
  assert.ok(evaluateVue(compileVue("<template><p>Hi</p></template>"), { vue: Vue }));
});
