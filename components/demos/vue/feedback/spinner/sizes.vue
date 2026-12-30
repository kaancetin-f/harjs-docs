<script setup lang="ts">
import { Spinner } from "@harjs/vue-ui";

const sizes = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;
</script>

<template>
  <div style="display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-12)">
    <Spinner v-for="size in sizes" :key="size" :size="size" />
  </div>
</template>
