import { Component, signal } from "@angular/core";
import { HarButton, HarFlex, HarNotification } from "@harjs/angular-ui";

const directions = [
  { value: "top-left", label: "Top Left" },
  { value: "top-right", label: "Top Right" },
  { value: "bottom-left", label: "Bottom Left" },
  { value: "bottom-right", label: "Bottom Right" },
] as const;

type Direction = (typeof directions)[number]["value"];

@Component({
  imports: [HarButton, HarFlex, HarNotification],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-8)">
      @for (item of directions; track item.value) {
        <button
          harButton
          [variant]="direction() === item.value ? 'filled' : 'outlined'"
          color="primary"
          (click)="show(item.value)"
        >
          {{ item.label }}
        </button>
      }
      <har-notification
        title="Docked {{ direction() }}"
        message="Each toast keeps the corner it was created with."
        status="information"
        [direction]="direction()"
        [trigger]="trigger()"
      />
    </har-flex>
  `,
})
export class NotificationDirection {
  readonly directions = directions;
  readonly trigger = signal(false);
  readonly direction = signal<Direction>("bottom-left");

  show(direction: Direction) {
    this.direction.set(direction);
    this.trigger.update((value) => !value);
  }
}
