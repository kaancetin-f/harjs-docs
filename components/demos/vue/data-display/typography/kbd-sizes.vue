<script setup lang="ts">
import { GridSystem, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Kbd } = Typography;

const sizes = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;
</script>

<template>
  <Flex flex-wrap="wrap" align-items="flex-end" gap="var(--space-8)">
    <Kbd v-for="size in sizes" :key="size" :size="size">⌘</Kbd>
  </Flex>
</template>
