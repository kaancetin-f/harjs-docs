<script setup lang="ts">
import { Button, useNotification } from "@harjs/vue-ui";

const notification = useNotification();

const messages = {
  loading: { title: "Publishing…", message: "Deploying Sprint 24." },
  success: { title: "Published", message: "Sprint 24 is live." },
  error: { title: "Publish failed", message: "Check the pipeline." },
};

const deploy = (fails: boolean) =>
  new Promise<void>((resolve, reject) => {
    window.setTimeout(() => (fails ? reject(new Error("Pipeline failed")) : resolve()), 2000);
  });

function publish(fails = false) {
  // The toast already reports the failure; the rejection is swallowed here
  notification.promise(deploy(fails), messages).catch(() => undefined);
}
</script>

<template>
  <div style="display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-12)">
    <Button variant="outlined" color="primary" @click="publish()">Publish</Button>
    <Button variant="outlined" color="red" @click="publish(true)">Fail Publish</Button>
  </div>
</template>
