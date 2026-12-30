<script setup lang="ts">
import { Button } from "@harjs/vue-ui";
</script>

<template>
  <div style="display: flex; flex-direction: column; align-items: flex-start; gap: var(--space-12)">
    <Button color="primary" full-width>Full width</Button>
    <Button variant="outlined" color="primary" full-width>Full width outlined</Button>
  </div>
</template>
