import { Component } from "@angular/core";
import { HarButton, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarFlex],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-12)">
      <button harButton color="primary" loading>Saving</button>
      <button harButton variant="outlined" color="primary" loading>Saving</button>
      <button harButton variant="borderless" color="primary" loading>Saving</button>
      <button harButton color="blue" loading [icon]="{ element: arrow, position: 'start' }">Continue</button>
      <button harButton shape="circle" color="primary" loading></button>
    </har-flex>

    <ng-template #arrow>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M3 8h10M9 4l4 4-4 4"
          stroke="currentColor"
          stroke-width="1.75"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </ng-template>
  `,
})
export class ButtonLoading {}
