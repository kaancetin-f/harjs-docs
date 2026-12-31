import { Component } from "@angular/core";
import { HarColumn, HarRow } from "@harjs/angular-ui";

@Component({
  imports: [HarColumn, HarRow],
  template: `
    <har-row>
      <har-column [size]="{ xs: 12, md: 6 }"><span class="docs-grid-cell">md 6</span></har-column>
      <har-column [size]="{ xs: 12, md: 6 }"><span class="docs-grid-cell">md 6</span></har-column>
      <har-column [size]="{ xs: 12, md: 4 }"><span class="docs-grid-cell">md 4</span></har-column>
      <har-column [size]="{ xs: 12, md: 4 }"><span class="docs-grid-cell">md 4</span></har-column>
      <har-column [size]="{ xs: 12, md: 4 }"><span class="docs-grid-cell">md 4</span></har-column>
    </har-row>
    <har-row>
      <har-column [size]="3"><span class="docs-grid-cell">3</span></har-column>
      <har-column [size]="3"><span class="docs-grid-cell">3</span></har-column>
      <har-column [size]="3"><span class="docs-grid-cell">3</span></har-column>
      <har-column [size]="3"><span class="docs-grid-cell">3</span></har-column>
    </har-row>
  `,
})
export class GridSystemColumns {}
