<script setup lang="ts">
import { GridSystem, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Blockquote } = Typography;

const colors = ["blue", "purple", "pink", "red", "orange", "yellow", "green", "teal", "cyan", "gray", "white"] as const;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-12)" width="100%">
    <Blockquote v-for="color in colors" :key="color" :color="color" :cite="color">
      A quoted passage with a {{ color }} accent bar.
    </Blockquote>
  </Flex>
</template>
