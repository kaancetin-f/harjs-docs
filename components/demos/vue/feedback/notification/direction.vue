<script setup lang="ts">
import { ref } from "vue";
import { Button, Notification } from "@harjs/vue-ui";

const directions = ["top-left", "top-right", "bottom-left", "bottom-right"] as const;
type Direction = (typeof directions)[number];

const trigger = ref(false);
const direction = ref<Direction>("bottom-left");

function show(next: Direction) {
  direction.value = next;
  trigger.value = !trigger.value;
}
</script>

<template>
  <div style="display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-12)">
    <Button
      v-for="item in directions"
      :key="item"
      :variant="direction === item ? 'filled' : 'outlined'"
      color="primary"
      @click="show(item)"
    >
      {{ item }}
    </Button>
    <Notification
      :title="`Docked ${direction}`"
      message="Each toast keeps the corner it was created with."
      status="information"
      :direction="direction"
      :trigger="trigger"
    />
  </div>
</template>
