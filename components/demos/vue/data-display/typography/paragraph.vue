<script setup lang="ts">
import { Typography } from "@harjs/vue-ui";

const { Paragraph } = Typography;

const sizes = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;
</script>

<template>
  <div style="display: flex; flex-direction: column; align-items: flex-start; gap: var(--space-12)">
    <Paragraph v-for="size in sizes" :key="size" :size="size">Body copy {{ size }}</Paragraph>
  </div>
</template>
