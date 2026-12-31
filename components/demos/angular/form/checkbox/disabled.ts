import { Component } from "@angular/core";
import { HarCheckbox, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarCheckbox, HarFlex],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-12)">
      <har-checkbox label="Unchecked" disabled />
      <har-checkbox label="Checked" [checked]="true" disabled />
    </har-flex>
  `,
})
export class CheckboxDisabled {}
