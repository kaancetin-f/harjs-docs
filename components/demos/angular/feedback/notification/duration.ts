import { Component, signal } from "@angular/core";
import { HarButton, HarFlex, HarNotification } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarFlex, HarNotification],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-8)">
      <button harButton [variant]="duration() === 3000 ? 'filled' : 'outlined'" color="primary" (click)="show(3000)">
        3 Seconds
      </button>
      <button harButton [variant]="duration() === 8000 ? 'filled' : 'outlined'" color="primary" (click)="show(8000)">
        8 Seconds
      </button>
      <har-notification
        [title]="duration() === 3000 ? 'Default duration' : 'Held for 8 seconds'"
        message="Close dismisses immediately and clears the timeout."
        status="information"
        direction="bottom-left"
        [duration]="duration()"
        [trigger]="trigger()"
      />
    </har-flex>
  `,
})
export class NotificationDuration {
  readonly trigger = signal(false);
  readonly duration = signal(3000);

  show(duration: number) {
    this.duration.set(duration);
    this.trigger.update((value) => !value);
  }
}
