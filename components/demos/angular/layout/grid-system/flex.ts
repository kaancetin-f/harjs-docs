import { Component } from "@angular/core";
import { HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex],
  template: `
    <har-flex flexDirection="column" gap="var(--space-20)" width="100%">
      <har-flex gap="var(--space-12)" width="100%">
        <span class="docs-grid-cell">One</span>
        <span class="docs-grid-cell">Two</span>
        <span class="docs-grid-cell">Three</span>
      </har-flex>
      <har-flex justifyContent="space-between" alignItems="center" gap="var(--space-12)" width="100%">
        <span class="docs-grid-cell is-fit">Start</span>
        <span class="docs-grid-cell is-fit">Between</span>
        <span class="docs-grid-cell is-fit">End</span>
      </har-flex>
      <har-flex flexWrap="wrap" gap="var(--space-12)" width="100%">
        <span class="docs-grid-cell is-fit">Wrap</span>
        <span class="docs-grid-cell is-fit">Gap 12</span>
        <span class="docs-grid-cell is-fit">One</span>
        <span class="docs-grid-cell is-fit">Two</span>
        <span class="docs-grid-cell is-fit">Three</span>
        <span class="docs-grid-cell is-fit">Four</span>
      </har-flex>
    </har-flex>
  `,
})
export class GridSystemFlex {}
