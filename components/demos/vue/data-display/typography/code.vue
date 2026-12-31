<script setup lang="ts">
import { Typography } from "@harjs/vue-ui";

const { Code } = Typography;

const sample = `import { Button } from "@harjs/vue-ui";

export function App() {
  return <Button color="primary">Save</Button>;
}`;
</script>

<template>
  <Code lang="tsx" :code="sample" />
</template>
