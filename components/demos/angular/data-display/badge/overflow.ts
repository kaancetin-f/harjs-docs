import { Component } from "@angular/core";
import { HarBadge, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarBadge, HarFlex],
  template: `
    <har-flex flexWrap="wrap" alignItems="flex-end" gap="var(--space-24)">
      <figure class="ds-demo-item">
        <div class="ds-demo-item-body">
          <har-badge [count]="99"><span [style]="host"></span></har-badge>
        </div>
        <figcaption>99</figcaption>
      </figure>
      <figure class="ds-demo-item">
        <div class="ds-demo-item-body">
          <har-badge [count]="100"><span [style]="host"></span></har-badge>
        </div>
        <figcaption>100 → 99+</figcaption>
      </figure>
      <figure class="ds-demo-item">
        <div class="ds-demo-item-body">
          <har-badge [count]="99" [config]="{ overflowCount: 10 }"><span [style]="host"></span></har-badge>
        </div>
        <figcaption>overflowCount 10</figcaption>
      </figure>
      <figure class="ds-demo-item">
        <div class="ds-demo-item-body">
          <har-badge [count]="1000" [config]="{ overflowCount: 999 }"><span [style]="host"></span></har-badge>
        </div>
        <figcaption>overflowCount 999</figcaption>
      </figure>
    </har-flex>
  `,
})
export class BadgeOverflow {
  readonly host =
    "display: block; width: 40px; height: 40px; border-radius: var(--radius-8); background: light-dark(var(--gray-200), var(--gray-800))";
}
