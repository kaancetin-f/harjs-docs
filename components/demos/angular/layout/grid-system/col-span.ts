import { Component } from "@angular/core";
import { HarGrid, HarGridItem } from "@harjs/angular-ui";

@Component({
  imports: [HarGrid, HarGridItem],
  template: `
    <har-grid [columns]="4" gap="var(--space-12)" width="100%">
      <har-grid-item [colSpan]="2"><span class="docs-grid-cell">Span 2</span></har-grid-item>
      <span class="docs-grid-cell">One</span>
      <span class="docs-grid-cell">Two</span>
      <har-grid-item [colSpan]="3"><span class="docs-grid-cell">Span 3</span></har-grid-item>
      <span class="docs-grid-cell">Four</span>
    </har-grid>
  `,
})
export class GridSystemColSpan {}
