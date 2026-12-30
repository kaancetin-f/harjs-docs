<script setup lang="ts">
import { Button } from "@harjs/vue-ui";

const radii = ["0", "2", "4", "6", "8", "12", "16", "20", "40", "full"] as const;
</script>

<template>
  <div style="display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-12)">
    <Button v-for="radius in radii" :key="radius" color="primary" :border="{ radius }">{{ radius }}</Button>
  </div>
</template>
