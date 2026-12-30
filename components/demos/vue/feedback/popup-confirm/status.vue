<script setup lang="ts">
import { ref } from "vue";
import { Button, PopupConfirm } from "@harjs/vue-ui";

const statuses = [
  { status: "success", color: "green", label: "Success" },
  { status: "save", color: "green", label: "Save" },
  { status: "warning", color: "orange", label: "Warning" },
  { status: "information", color: "cyan", label: "Information" },
  { status: "error", color: "red", label: "Error" },
  { status: "delete", color: "red", label: "Delete" },
] as const;

const open = ref(false);
const active = ref<(typeof statuses)[number]>(statuses[0]);

function show(item: (typeof statuses)[number]) {
  active.value = item;
  open.value = true;
}
</script>

<template>
  <div style="display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-12)">
    <Button v-for="item in statuses" :key="item.status" variant="outlined" :color="item.color" @click="show(item)">
      {{ item.label }}
    </Button>
    <PopupConfirm
      :is-open="open"
      :title="active.label"
      message="The confirm control uses the status color. Cancel stays outlined gray."
      :status="active.status"
      :buttons="{ cancel: {} }"
      :config="{ locale: 'en' }"
      @confirm="open = false"
    />
  </div>
</template>
