import { Component } from "@angular/core";
import { HarBadge, HarFlex, HarIcon } from "@harjs/angular-ui";

@Component({
  imports: [HarBadge, HarFlex, HarIcon],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-24)">
      <har-badge dot>
        <span [style]="host"><svg harIcon="Inbox-Fill" [size]="18" /></span>
      </har-badge>
      <har-badge dot><a href="#badge-dot" style="color: var(--blue-600)">Link</a></har-badge>
    </har-flex>
  `,
})
export class BadgeDot {
  readonly host =
    "display: inline-flex; align-items: center; justify-content: center; width: 40px; height: 40px; border-radius: var(--radius-8); background: light-dark(var(--gray-200), var(--gray-800)); color: light-dark(var(--gray-700), var(--gray-300))";
}
