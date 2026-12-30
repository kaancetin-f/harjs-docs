<script setup lang="ts">
import { ref } from "vue";
import { Button, PopupConfirm, Typography } from "@harjs/vue-ui";

const { Paragraph } = Typography;

const open = ref(false);
const status = ref("Sprint 24 is in review.");

function handleConfirm(confirm: boolean) {
  open.value = false;
  if (confirm) status.value = "Sprint 24 was deleted.";
}
</script>

<template>
  <div style="display: flex; flex-direction: column; align-items: flex-start; gap: var(--space-12)">
    <Button variant="outlined" color="red" @click="open = true">Delete sprint</Button>
    <PopupConfirm
      :is-open="open"
      title="Delete this record?"
      message="Sprint 24 will be removed from the board. This cannot be undone."
      status="delete"
      :buttons="{ okay: { children: 'Delete' }, cancel: { children: 'Keep sprint' } }"
      @confirm="handleConfirm"
    />
    <Paragraph size="sm" color="gray-600">{{ status }}</Paragraph>
  </div>
</template>
