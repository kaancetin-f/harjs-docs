<script setup lang="ts">
import { ref } from "vue";
import { Button, PopupConfirm } from "@harjs/vue-ui";

const open = ref(false);
</script>

<template>
  <Button variant="outlined" color="primary" @click="open = true">Review notes</Button>
  <PopupConfirm
    :is-open="open"
    title="Promote with open notes?"
    message="Coverage is 94% and the bundle is in budget, but staging is two commits behind main. The changelog still needs the migration note, and QA wants a pass on the empty states before you promote."
    status="warning"
    :buttons="{ cancel: {} }"
    :config="{ locale: 'en' }"
    @confirm="open = false"
  />
</template>
