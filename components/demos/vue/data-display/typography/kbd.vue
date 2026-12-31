<script setup lang="ts">
import { GridSystem, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Kbd } = Typography;
</script>

<template>
  <Flex flex-wrap="wrap" align-items="center" gap="var(--space-8)">
    <Kbd>⌘</Kbd>
    <Kbd>K</Kbd>
    <Kbd>Shift</Kbd>
    <Kbd>Esc</Kbd>
  </Flex>
</template>
