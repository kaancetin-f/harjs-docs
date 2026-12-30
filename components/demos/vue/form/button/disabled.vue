<script setup lang="ts">
import { Button } from "@harjs/vue-ui";
</script>

<template>
  <div style="display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-12)">
    <Button color="primary" disabled>Disabled</Button>
    <Button variant="outlined" color="primary" disabled>Disabled</Button>
    <Button variant="borderless" color="primary" disabled>Disabled</Button>
  </div>
</template>
