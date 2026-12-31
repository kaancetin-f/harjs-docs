import { Component } from "@angular/core";
import { HarBadge, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarBadge, HarFlex],
  template: `
    <har-flex flexWrap="wrap" alignItems="flex-end" gap="var(--space-24)">
      <a href="#badge-clickable">
        <har-badge [count]="5"><span [style]="host"></span></har-badge>
      </a>
      <a href="#badge-clickable">
        <har-badge [count]="0" [config]="{ showZero: true }"><span [style]="host"></span></har-badge>
      </a>
    </har-flex>
  `,
})
export class BadgeClickable {
  readonly host =
    "display: block; width: 40px; height: 40px; border-radius: var(--radius-8); background: light-dark(var(--gray-200), var(--gray-800))";
}
