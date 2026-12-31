import { Component } from "@angular/core";
import { HarButton, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarFlex],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-12)">
      <button harButton shape="circle" color="primary" [icon]="{ element: plus }"></button>
      <button harButton shape="square" color="primary" [icon]="{ element: plus }"></button>
      <button harButton shape="circle" color="primary" variant="outlined" [icon]="{ element: plus }"></button>
      <button harButton shape="square" color="primary" variant="outlined" [icon]="{ element: plus }"></button>
    </har-flex>

    <ng-template #plus>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M8 3v10M3 8h10" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" />
      </svg>
    </ng-template>
  `,
})
export class ButtonShapes {}
