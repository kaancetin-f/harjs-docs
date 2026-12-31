import assert from "node:assert/strict";
import { test } from "node:test";
import { lastModified } from "./last-modified.ts";

const dates = {
  "content/vue/components/form/input.mdx": "2026-12-01T10:00:00+03:00",
  "components/demos/vue/form/input/basic.vue": "2026-12-05T10:00:00+03:00",
  "components/demos/vue/form/input-group/basic.vue": "2026-12-09T10:00:00+03:00",
};

test("sayfanın ve örneklerinin en yeni tarihi alınır", () => {
  const date = lastModified(["content/vue/components/form/input.mdx", "components/demos/vue/form/input/"], dates);
  assert.equal(date?.toISOString(), "2026-12-05T07:00:00.000Z");
});

test("tarihi bilinmeyen sayfaya tarih verilmez", () => {
  assert.equal(lastModified(["content/vue/index.mdx"], dates), undefined);
});
