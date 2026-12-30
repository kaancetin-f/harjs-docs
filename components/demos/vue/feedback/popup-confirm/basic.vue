<script setup lang="ts">
import { ref } from "vue";
import { Button, PopupConfirm } from "@harjs/vue-ui";

const open = ref(false);
</script>

<template>
  <Button variant="outlined" color="primary" @click="open = true">Confirm action</Button>
  <PopupConfirm
    :is-open="open"
    title="Promote Sprint 24?"
    message="Production will receive the current staging build."
    status="information"
    :buttons="{ cancel: {} }"
    :config="{ locale: 'en' }"
    @confirm="open = false"
  />
</template>
