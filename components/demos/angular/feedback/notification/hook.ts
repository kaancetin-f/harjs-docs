import { Component, inject } from "@angular/core";
import { HarButton, HarFlex, HarNotificationService } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarFlex],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-8)">
      <button harButton variant="outlined" color="primary" (click)="publish()">Success</button>
      <button harButton variant="outlined" color="red" (click)="fail()">Error</button>
      <button harButton variant="outlined" color="primary" (click)="notification.warning('Contracts drifted')">
        Warning
      </button>
    </har-flex>
  `,
})
export class NotificationHook {
  readonly notification = inject(HarNotificationService);

  publish() {
    this.notification.success("Aurora is live", { message: "Sprint 24 shipped to production." });
  }

  fail() {
    this.notification.error("Publish failed", { message: "Check the pipeline." });
  }
}
