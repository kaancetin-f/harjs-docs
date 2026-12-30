<script setup lang="ts">
import { h } from "vue";
import { Button, Icon } from "@harjs/vue-ui";
</script>

<template>
  <div style="display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-12)">
    <Button color="primary" :icon="{ element: h(Icon, { icon: 'ArrowLeft' }), position: 'start' }">Back</Button>
    <Button variant="outlined" color="primary" :icon="{ element: h(Icon, { icon: 'ArrowRight' }), position: 'end' }">
      Next
    </Button>
    <Button
      variant="outlined"
      color="gray"
      :icon="{ element: h(Icon, { icon: 'ArrowLeft' }) }"
      :config="{ endIcon: h(Icon, { icon: 'ArrowRight' }) }"
    >
      Both
    </Button>
    <Button color="primary" shape="square" aria-label="Add" :icon="{ element: h(Icon, { icon: 'Add' }) }" />
  </div>
</template>
