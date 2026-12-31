import { Component, signal } from "@angular/core";
import { HarBadge, HarButton, HarFlex, HarSwitch } from "@harjs/angular-ui";

@Component({
  imports: [HarBadge, HarButton, HarFlex, HarSwitch],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)">
      <har-flex alignItems="center" gap="var(--space-16)">
        <har-badge [count]="show() ? count() : 0"><span [style]="host"></span></har-badge>
        <har-badge [dot]="show()"><span [style]="host"></span></har-badge>
      </har-flex>
      <har-flex alignItems="center" gap="var(--space-12)">
        <button harButton size="sm" color="primary" aria-label="Increase" (click)="count.set(count() + 1)">+</button>
        <button harButton size="sm" variant="outlined" color="primary" aria-label="Decrease" (click)="handleClick()">
          −
        </button>
        <har-switch [(checked)]="show" aria-label="Show badges" />
      </har-flex>
    </har-flex>
  `,
})
export class BadgeDynamic {
  readonly count = signal(5);
  readonly show = signal(true);
  readonly host =
    "display: block; width: 40px; height: 40px; border-radius: var(--radius-8); background: light-dark(var(--gray-200), var(--gray-800))";

  handleClick() {
    this.count.set(Math.max(0, this.count() - 1));
  }
}
