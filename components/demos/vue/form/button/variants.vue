<script setup lang="ts">
import { Button } from "@harjs/vue-ui";

const styles = [
  { variant: "filled", label: "Filled" },
  { variant: "outlined", label: "Outlined" },
  { variant: "borderless", label: "Ghost" },
  { variant: "surface-borderless", label: "Subtle" },
] as const;

const colors = [
  { color: "primary", label: "Brand" },
  { color: "gray", label: "Neutral" },
  { color: "red", label: "Danger" },
] as const;
</script>

<template>
  <div style="display: flex; flex-direction: column; align-items: flex-start; gap: var(--space-12)">
    <div v-for="{ color, label } in colors" :key="color" style="display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-12)">
      <Button v-for="style in styles" :key="style.variant" :variant="style.variant" :color="color">
        {{ label }} {{ style.label }}
      </Button>
    </div>
  </div>
</template>
