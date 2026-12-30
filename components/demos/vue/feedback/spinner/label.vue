<script setup lang="ts">
import { Spinner, Typography } from "@harjs/vue-ui";

const { Paragraph } = Typography;
</script>

<template>
  <div style="display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-12)">
    <Spinner size="sm" label="Checking the pipeline." />
    <Paragraph>Checking the pipeline.</Paragraph>
  </div>
</template>
