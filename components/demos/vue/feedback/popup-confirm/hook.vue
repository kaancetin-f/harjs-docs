<script setup lang="ts">
import { ref } from "vue";
import { Button, Typography, useConfirm } from "@harjs/vue-ui";

const { Paragraph } = Typography;

const confirm = useConfirm();
const result = ref("Waiting");

async function remove() {
  const ok = await confirm.ask({
    title: "Remove this item?",
    message: "The card leaves the board. Related comments stay in the archive.",
    status: "delete",
    confirmText: "Remove",
    cancelText: "Keep item",
  });
  result.value = ok ? "Removed" : "Kept";
}
</script>

<template>
  <div style="display: flex; flex-direction: column; align-items: flex-start; gap: var(--space-12)">
    <Button variant="outlined" color="red" @click="remove">Remove via hook</Button>
    <Paragraph size="sm" color="gray-600">{{ result }}</Paragraph>
  </div>
</template>
