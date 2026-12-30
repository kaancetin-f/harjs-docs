<script setup lang="ts">
import { ref } from "vue";
import { Button, PopupConfirm, Typography } from "@harjs/vue-ui";

const { Paragraph } = Typography;

const open = ref(false);
const result = ref("Waiting");

function handleConfirm(confirm: boolean) {
  open.value = false;
  result.value = confirm ? "Promoted" : "Kept in staging";
}
</script>

<template>
  <div style="display: flex; flex-direction: column; align-items: flex-start; gap: var(--space-12)">
    <Button variant="outlined" color="primary" @click="open = true">Promote</Button>
    <PopupConfirm
      :is-open="open"
      title="Promote to production?"
      message="Sprint 24 will go live for every workspace."
      status="success"
      :buttons="{ okay: { children: 'Promote' }, cancel: { children: 'Keep staging' } }"
      @confirm="handleConfirm"
    />
    <Paragraph size="sm" color="gray-600">{{ result }}</Paragraph>
  </div>
</template>
