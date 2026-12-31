import { Component } from "@angular/core";
import { HarBadge, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarBadge, HarFlex],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-12)">
      <har-badge [count]="25" />
      <har-badge [count]="4" status="warning" />
      <har-badge [count]="109" status="primary" />
      <har-badge [count]="25" status="success" />
    </har-flex>
  `,
})
export class BadgeStandalone {}
