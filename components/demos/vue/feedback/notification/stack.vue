<script setup lang="ts">
import { Button, useNotification } from "@harjs/vue-ui";

const notification = useNotification();
</script>

<template>
  <Button
    variant="outlined"
    color="primary"
    @click="notification.warning('Deploy queued', { message: 'Push more than five to see them pile up.' })"
  >
    Push toast
  </Button>
</template>
