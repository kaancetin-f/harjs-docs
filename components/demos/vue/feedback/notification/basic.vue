<script setup lang="ts">
import { ref } from "vue";
import { Button, Notification } from "@harjs/vue-ui";

const trigger = ref(false);
</script>

<template>
  <Button variant="outlined" color="primary" @click="trigger = !trigger">Show toast</Button>
  <Notification
    title="Aurora is live"
    message="Sprint 24 shipped to production."
    status="success"
    direction="bottom-left"
    :trigger="trigger"
  />
</template>
