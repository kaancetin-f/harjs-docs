import { Component } from "@angular/core";
import { HarGrid, HarGridItem } from "@harjs/angular-ui";

@Component({
  imports: [HarGrid, HarGridItem],
  template: `
    <har-grid [columns]="3" gap="var(--space-12)" width="100%">
      <har-grid-item [rowSpan]="2"><span class="docs-grid-cell">Row 2</span></har-grid-item>
      <span class="docs-grid-cell">One</span>
      <span class="docs-grid-cell">Two</span>
      <span class="docs-grid-cell">Three</span>
      <span class="docs-grid-cell">Four</span>
    </har-grid>
  `,
})
export class GridSystemRowSpan {}
