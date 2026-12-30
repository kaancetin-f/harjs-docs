<script setup lang="ts">
import { Button, useNotification } from "@harjs/vue-ui";

const notification = useNotification();
</script>

<template>
  <div style="display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-12)">
    <Button
      variant="outlined"
      color="primary"
      @click="notification.success('Aurora is live', { message: 'Sprint 24 shipped to production.' })"
    >
      Success
    </Button>
    <Button
      variant="outlined"
      color="red"
      @click="notification.error('Publish failed', { message: 'Check the pipeline.' })"
    >
      Error
    </Button>
    <Button variant="outlined" color="primary" @click="notification.warning('Contracts drifted')">Warning</Button>
  </div>
</template>
