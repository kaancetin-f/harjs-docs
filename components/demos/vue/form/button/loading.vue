<script setup lang="ts">
import { h } from "vue";
import { Button, Icon } from "@harjs/vue-ui";
</script>

<template>
  <div style="display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-12)">
    <Button color="primary" loading>Saving</Button>
    <Button variant="outlined" color="primary" loading>Saving</Button>
    <Button variant="borderless" color="primary" loading>Saving</Button>
    <Button color="blue" loading :icon="{ element: h(Icon, { icon: 'ArrowRight' }) }">Continue</Button>
    <Button shape="circle" color="primary" loading aria-label="Saving" />
  </div>
</template>
