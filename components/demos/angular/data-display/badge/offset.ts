import { Component } from "@angular/core";
import { HarBadge } from "@harjs/angular-ui";

@Component({
  imports: [HarBadge],
  template: `
    <har-badge [count]="5" [config]="{ offset: [10, 10] }"><span [style]="host"></span></har-badge>
  `,
})
export class BadgeOffset {
  readonly host =
    "display: block; width: 40px; height: 40px; border-radius: var(--radius-8); background: light-dark(var(--gray-200), var(--gray-800))";
}
