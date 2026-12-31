import { Component } from "@angular/core";
import { HarBox, HarButton, HarCard, HarColumn, HarFlex, HarRow } from "@harjs/angular-ui";

@Component({
  imports: [HarBox, HarButton, HarCard, HarColumn, HarFlex, HarRow],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="100%">
      <har-box direction="flex-end">
        <button harButton size="sm" variant="outlined">Cancel</button>
        <button harButton size="sm">Save</button>
      </har-box>
      <har-row>
        <har-column [size]="{ xs: 12, md: 8 }">
          <har-card title="Main">Eight columns from md up. Full width on small screens.</har-card>
        </har-column>
        <har-column [size]="{ xs: 12, md: 4 }"><har-card title="Aside">Four columns from md up.</har-card></har-column>
      </har-row>
    </har-flex>
  `,
})
export class GridSystemBasic {}
