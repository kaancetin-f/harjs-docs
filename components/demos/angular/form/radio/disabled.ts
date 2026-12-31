import { Component } from "@angular/core";
import { HarFlex, HarRadio } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex, HarRadio],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-12)">
      <har-radio label="Unchecked" disabled />
      <har-radio label="Checked" [selected]="true" disabled />
    </har-flex>
  `,
})
export class RadioDisabled {}
