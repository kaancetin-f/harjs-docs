import { Component } from "@angular/core";
import { HarFlex, HarGrid } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex, HarGrid],
  template: `
    <har-flex flexDirection="column" gap="var(--space-20)" width="100%">
      <har-grid [columns]="3" gap="var(--space-12)" width="100%">
        <span class="docs-grid-cell">One</span>
        <span class="docs-grid-cell">Two</span>
        <span class="docs-grid-cell">Three</span>
      </har-grid>
      <har-grid columns="1fr 2fr 1fr" gap="var(--space-12)" width="100%">
        <span class="docs-grid-cell">1fr</span>
        <span class="docs-grid-cell">2fr</span>
        <span class="docs-grid-cell">1fr</span>
      </har-grid>
    </har-flex>
  `,
})
export class GridSystemGrid {}
