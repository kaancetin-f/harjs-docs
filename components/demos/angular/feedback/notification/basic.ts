import { Component, signal } from "@angular/core";
import { HarButton, HarNotification } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarNotification],
  template: `
    <button harButton variant="outlined" color="primary" (click)="trigger.set(!trigger())">Show toast</button>
    <har-notification
      title="Aurora is live"
      message="Sprint 24 shipped to production."
      status="success"
      direction="bottom-left"
      [trigger]="trigger()"
    />
  `,
})
export class NotificationBasic {
  readonly trigger = signal(false);
}
