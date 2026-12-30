<script setup lang="ts">
import { h } from "vue";
import { Button, Icon } from "@harjs/vue-ui";
</script>

<template>
  <div style="display: flex; flex-direction: column; align-items: flex-start; gap: var(--space-12)">
    <Button color="primary" full-width align="left" :icon="{ element: h(Icon, { icon: 'ArrowLeft' }) }">Left</Button>
    <Button color="primary" full-width align="center" :icon="{ element: h(Icon, { icon: 'ArrowLeft' }) }">Center</Button>
    <Button color="primary" full-width align="right" :icon="{ element: h(Icon, { icon: 'ArrowLeft' }) }">Right</Button>
    <Button
      variant="outlined"
      color="primary"
      full-width
      align="left"
      :icon="{ element: h(Icon, { icon: 'ArrowRight' }), position: 'end' }"
    >
      Icon at the end
    </Button>
  </div>
</template>
