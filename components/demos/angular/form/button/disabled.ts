import { Component } from "@angular/core";
import { HarButton, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarFlex],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-12)">
      <button harButton color="primary" disabled>Disabled</button>
      <button harButton variant="outlined" color="primary" disabled>Disabled</button>
      <button harButton variant="borderless" color="primary" disabled>Disabled</button>
    </har-flex>
  `,
})
export class ButtonDisabled {}
