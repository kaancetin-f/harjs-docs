<script setup lang="ts">
import { Button } from "@harjs/vue-ui";

const sizes = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;
</script>

<template>
  <div style="display: flex; flex-wrap: wrap; align-items: flex-end; gap: var(--space-12)">
    <Button v-for="size in sizes" :key="size" :size="size" color="primary">{{ size }}</Button>
  </div>
</template>
