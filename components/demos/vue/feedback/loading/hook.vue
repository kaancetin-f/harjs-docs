<script setup lang="ts">
import { Button, useLoading } from "@harjs/vue-ui";

const { isLoading, setIsLoading } = useLoading();

function show() {
  setIsLoading(true);
  window.setTimeout(() => setIsLoading(false), 1600);
}
</script>

<template>
  <Button variant="outlined" color="primary" :disabled="isLoading" @click="show">Show loading</Button>
</template>
