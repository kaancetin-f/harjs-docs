import { Component } from "@angular/core";
import { HarButton, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarFlex],
  template: `
    <har-flex flexDirection="column" gap="var(--space-12)" width="100%">
      <button harButton color="primary" fullWidth align="left" [icon]="{ element: 'ArrowLeft', position: 'start' }">
        Left
      </button>
      <button harButton color="primary" fullWidth align="center" [icon]="{ element: 'ArrowLeft', position: 'start' }">
        Center
      </button>
      <button harButton color="primary" fullWidth align="right" [icon]="{ element: 'ArrowLeft', position: 'start' }">
        Right
      </button>
      <button
        harButton
        variant="outlined"
        color="primary"
        fullWidth
        align="left"
        [icon]="{ element: 'ArrowRight', position: 'end' }"
      >
        Icon at the end
      </button>
    </har-flex>
  `,
})
export class ButtonAlign {}
