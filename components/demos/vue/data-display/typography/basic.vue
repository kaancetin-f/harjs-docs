<script setup lang="ts">
import { GridSystem, Typography } from "@harjs/vue-ui";

const { Flex } = GridSystem;
const { Title, Paragraph, Blockquote, Kbd } = Typography;
</script>

<template>
  <Flex flex-direction="column" gap="var(--space-16)" width="100%">
    <Title size="lg">Product updates</Title>
    <Paragraph>
      Press <Kbd>⌘</Kbd> <Kbd>K</Kbd> to search headings, body copy, quotes, and keys.
    </Paragraph>
    <Blockquote cite="Ada Lovelace">
      The Analytical Engine weaves algebraic patterns, just as the Jacquard loom weaves flowers and leaves.
    </Blockquote>
  </Flex>
</template>
