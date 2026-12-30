<script setup lang="ts">
import { ref } from "vue";
import { Button, Loading } from "@harjs/vue-ui";

const visible = ref(false);

function show() {
  visible.value = true;
  window.setTimeout(() => (visible.value = false), 1600);
}
</script>

<template>
  <Button variant="outlined" color="primary" @click="show">Show loading</Button>
  <Loading v-if="visible" />
</template>
