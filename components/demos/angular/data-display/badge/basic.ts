import { Component } from "@angular/core";
import { HarBadge, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarBadge, HarFlex],
  template: `
    <har-flex flexWrap="wrap" alignItems="flex-end" gap="var(--space-24)">
      <figure class="ds-demo-item">
        <div class="ds-demo-item-body">
          <har-badge [count]="5"><span [style]="host"></span></har-badge>
        </div>
        <figcaption>Count</figcaption>
      </figure>
      <figure class="ds-demo-item">
        <div class="ds-demo-item-body">
          <har-badge [count]="0"><span [style]="host"></span></har-badge>
        </div>
        <figcaption>Zero hidden</figcaption>
      </figure>
      <figure class="ds-demo-item">
        <div class="ds-demo-item-body">
          <har-badge [count]="0" [config]="{ showZero: true }"><span [style]="host"></span></har-badge>
        </div>
        <figcaption>showZero</figcaption>
      </figure>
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
        <figcaption>Over 99</figcaption>
      </figure>
    </har-flex>
  `,
})
export class BadgeBasic {
  readonly host =
    "display: block; width: 40px; height: 40px; border-radius: var(--radius-8); background: light-dark(var(--gray-200), var(--gray-800))";
}
