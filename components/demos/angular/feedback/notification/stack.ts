import { Component, signal } from "@angular/core";
import { HarButton, HarNotification } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarNotification],
  template: `
    <button harButton variant="outlined" color="primary" (click)="trigger.set(!trigger())">Push toast</button>
    <har-notification
      title="Deploy queued"
      message="Push more than five to see them pile up."
      status="warning"
      direction="bottom-left"
      [trigger]="trigger()"
    />
  `,
})
export class NotificationStack {
  readonly trigger = signal(false);
}
