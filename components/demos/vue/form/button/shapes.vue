<script setup lang="ts">
import { h } from "vue";
import { Button, Icon } from "@harjs/vue-ui";
</script>

<template>
  <div style="display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-12)">
    <Button shape="circle" color="primary" aria-label="Add" :icon="{ element: h(Icon, { icon: 'Add' }) }" />
    <Button shape="square" color="primary" aria-label="Add" :icon="{ element: h(Icon, { icon: 'Add' }) }" />
    <Button shape="circle" color="primary" variant="outlined" aria-label="Add" :icon="{ element: h(Icon, { icon: 'Add' }) }" />
    <Button shape="square" color="primary" variant="outlined" aria-label="Add" :icon="{ element: h(Icon, { icon: 'Add' }) }" />
  </div>
</template>
