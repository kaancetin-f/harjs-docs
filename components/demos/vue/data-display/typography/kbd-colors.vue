<script setup lang="ts">
import { GridSystem, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Kbd } = Typography;

const colors = ["blue", "purple", "pink", "red", "orange", "yellow", "green", "teal", "cyan", "gray", "white"] as const;
</script>

<template>
  <Flex flex-wrap="wrap" align-items="center" gap="var(--space-8)">
    <Kbd v-for="color in colors" :key="color" :color="color">⌘</Kbd>
  </Flex>
</template>
