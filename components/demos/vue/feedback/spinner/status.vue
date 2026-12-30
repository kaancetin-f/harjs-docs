<script setup lang="ts">
import { Spinner } from "@harjs/vue-ui";

const statuses = ["primary", "secondary", "information", "success", "warning", "danger"] as const;
</script>

<template>
  <div style="display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-12)">
    <Spinner v-for="status in statuses" :key="status" :status="status" />
  </div>
</template>
