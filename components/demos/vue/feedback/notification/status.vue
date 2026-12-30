<script setup lang="ts">
import { Button, useNotification } from "@harjs/vue-ui";

const notification = useNotification();

const toasts = [
  { status: "information", title: "Invite link created", message: "Share the secure link with your team." },
  { status: "success", title: "Invitation sent", message: "Your teammate can now join the workspace." },
  { status: "warning", title: "Permissions need review", message: "Some members have outdated access." },
  { status: "error", title: "Access removed", message: "The member can no longer open this workspace." },
] as const;
</script>

<template>
  <div style="display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-12)">
    <Button
      v-for="toast in toasts"
      :key="toast.status"
      variant="outlined"
      color="gray"
      @click="notification.show(toast)"
    >
      {{ toast.title }}
    </Button>
  </div>
</template>
