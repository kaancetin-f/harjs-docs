import { Component } from "@angular/core";
import { HarFlex, HarSwitch } from "@harjs/angular-ui";

@Component({
  imports: [HarFlex, HarSwitch],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-12)">
      <har-switch label="Off" disabled />
      <har-switch label="On" [checked]="true" disabled />
    </har-flex>
  `,
})
export class SwitchDisabled {}
