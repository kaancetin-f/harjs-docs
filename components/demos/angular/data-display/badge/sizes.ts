import { Component } from "@angular/core";
import { HarBadge, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarBadge, HarFlex],
  template: `
    <har-flex flexWrap="wrap" alignItems="flex-end" gap="var(--space-24)">
      <figure class="ds-demo-item">
        <div class="ds-demo-item-body">
          <har-badge [count]="5" size="sm"><span [style]="host"></span></har-badge>
        </div>
        <figcaption>sm</figcaption>
      </figure>
      <figure class="ds-demo-item">
        <div class="ds-demo-item-body">
          <har-badge [count]="5" size="md"><span [style]="host"></span></har-badge>
        </div>
        <figcaption>md</figcaption>
      </figure>
      <figure class="ds-demo-item">
        <div class="ds-demo-item-body">
          <har-badge [count]="5" size="lg"><span [style]="host"></span></har-badge>
        </div>
        <figcaption>lg</figcaption>
      </figure>
    </har-flex>
  `,
})
export class BadgeSizes {
  readonly host =
    "display: block; width: 40px; height: 40px; border-radius: var(--radius-8); background: light-dark(var(--gray-200), var(--gray-800))";
}
