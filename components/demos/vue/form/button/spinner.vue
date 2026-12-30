<script setup lang="ts">
import { h } from "vue";
import { Button } from "@harjs/vue-ui";

const dots = () =>
  h(
    "svg",
    { viewBox: "0 0 16 16", fill: "currentColor", "aria-hidden": true },
    [3, 8, 13].map((cx, index) =>
      h("circle", { cx, cy: 8, r: 1.6 }, [
        h("animate", {
          attributeName: "opacity",
          values: "0.25;1;0.25",
          dur: "0.8s",
          begin: `${index * 0.15}s`,
          repeatCount: "indefinite",
        }),
      ]),
    ),
  );
</script>

<template>
  <div style="display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-12)">
    <Button color="primary" loading :spinner="dots()">Uploading</Button>
    <Button variant="outlined" color="primary" loading :spinner="dots()">Uploading</Button>
    <Button shape="square" color="primary" loading :spinner="dots()" aria-label="Uploading" />
  </div>
</template>
