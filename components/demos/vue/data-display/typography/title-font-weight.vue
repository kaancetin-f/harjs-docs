<script setup lang="ts">
import { Typography } from "@harjs/vue-ui";

const { Title } = Typography;

const weights = ["400", "500", "600", "700", "800"] as const;
</script>

<template>
  <div style="display: flex; flex-direction: column; align-items: flex-start; gap: var(--space-12)">
    <Title v-for="weight in weights" :key="weight" size="lg" :font-weight="weight">Weight {{ weight }}</Title>
  </div>
</template>
