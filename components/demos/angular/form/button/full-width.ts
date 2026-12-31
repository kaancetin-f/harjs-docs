import { Component } from "@angular/core";
import { HarButton, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarFlex],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="100%">
      <button harButton color="primary" fullWidth>Full width</button>
      <button harButton variant="outlined" color="primary" fullWidth>Full width outlined</button>
    </har-flex>
  `,
})
export class ButtonFullWidth {}
