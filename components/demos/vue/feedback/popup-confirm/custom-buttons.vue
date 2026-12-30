<script setup lang="ts">
import { ref } from "vue";
import { Button, PopupConfirm } from "@harjs/vue-ui";

const open = ref(false);
</script>

<template>
  <Button variant="outlined" color="primary" @click="open = true">Custom labels</Button>
  <PopupConfirm
    :is-open="open"
    title="Save draft?"
    message="Keep the current copy in drafts before you leave."
    status="save"
    :buttons="{
      okay: { children: 'Save draft', color: 'green' },
      cancel: { children: 'Discard', color: 'red' },
    }"
    @confirm="open = false"
  />
</template>
