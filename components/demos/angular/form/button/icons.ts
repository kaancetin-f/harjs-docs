import { Component } from "@angular/core";
import { HarButton, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarFlex],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-12)">
      <button harButton color="primary" [icon]="{ element: 'ArrowLeft', position: 'start' }">Back</button>
      <button harButton variant="outlined" color="primary" [icon]="{ element: 'ArrowRight', position: 'end' }">Next</button>
      <button
        harButton
        variant="outlined"
        color="gray"
        [icon]="{ element: 'ArrowLeft' }"
        [config]="{ endIcon: 'ArrowRight' }"
      >
        Both
      </button>
      <button harButton color="primary" shape="square" aria-label="Add" [icon]="{ element: 'Add' }"></button>
    </har-flex>
  `,
})
export class ButtonIcons {}
