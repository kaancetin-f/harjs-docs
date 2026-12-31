<script setup lang="ts">
import { GridSystem, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Blockquote } = Typography;

const sizes = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-12)" width="100%">
    <Blockquote v-for="size in sizes" :key="size" :size="size" :cite="`size ${size}`">
      Quoted copy at {{ size }}.
    </Blockquote>
  </Flex>
</template>
