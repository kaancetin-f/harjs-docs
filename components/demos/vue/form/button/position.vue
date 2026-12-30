<script setup lang="ts">
import { Button } from "@harjs/vue-ui";
</script>

<template>
  <div style="position: relative; height: 160px">
    <Button color="primary" size="sm" :position="{ type: 'absolute', inset: ['top', 'left'] }">top left</Button>
    <Button color="primary" size="sm" :position="{ type: 'absolute', inset: ['top', 'right'] }">top right</Button>
    <Button color="primary" size="sm" :position="{ type: 'absolute', inset: ['bottom', 'left'] }">bottom left</Button>
    <Button color="primary" size="sm" :position="{ type: 'absolute', inset: ['bottom', 'right'] }">bottom right</Button>
  </div>
</template>
