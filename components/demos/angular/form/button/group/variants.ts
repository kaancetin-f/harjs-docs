import { Component } from "@angular/core";
import { HarButton, HarButtonGroup, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarButtonGroup, HarFlex],
  template: `
    <har-flex flexDirection="column" alignItems="flex-start" gap="var(--space-16)">
      <har-button-group variant="filled" color="primary">
        <button harButton>One</button>
        <button harButton>Two</button>
        <button harButton>Three</button>
      </har-button-group>
      <har-button-group variant="outlined" color="primary" size="sm">
        <button harButton>One</button>
        <button harButton>Two</button>
        <button harButton>Three</button>
      </har-button-group>
    </har-flex>
  `,
})
export class ButtonGroupVariants {}
