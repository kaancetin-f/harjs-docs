<script setup lang="ts">
import { Typography } from "@harjs/vue-ui";

const { Title } = Typography;

const sizes = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;
</script>

<template>
  <div style="display: flex; flex-direction: column; align-items: flex-start; gap: var(--space-12)">
    <Title v-for="size in sizes" :key="size" :size="size">Heading {{ size }}</Title>
  </div>
</template>
