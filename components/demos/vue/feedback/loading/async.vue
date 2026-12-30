<script setup lang="ts">
import { Button, useLoading } from "@harjs/vue-ui";

const { isLoading, setIsLoading } = useLoading();

const saveAurora = () => new Promise<void>((resolve) => window.setTimeout(resolve, 2000));

async function save() {
  setIsLoading(true);
  try {
    await saveAurora();
  } finally {
    setIsLoading(false);
  }
}
</script>

<template>
  <Button color="primary" :disabled="isLoading" @click="save">Save</Button>
</template>
