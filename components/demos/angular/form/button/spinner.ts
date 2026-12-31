import { Component } from "@angular/core";
import { HarButton, HarFlex } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarFlex],
  template: `
    <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-12)">
      <button harButton color="primary" loading [spinner]="dots">Uploading</button>
      <button harButton variant="outlined" color="primary" loading [spinner]="dots">Uploading</button>
      <button harButton shape="square" color="primary" loading [spinner]="dots"></button>
    </har-flex>

    <ng-template #dots>
      <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        @for (dot of circles; track dot.cx) {
          <circle [attr.cx]="dot.cx" cy="8" r="1.6">
            <animate
              attributeName="opacity"
              values="0.25;1;0.25"
              dur="0.8s"
              [attr.begin]="dot.begin"
              repeatCount="indefinite"
            />
          </circle>
        }
      </svg>
    </ng-template>
  `,
})
export class ButtonLoadingSpinner {
  readonly circles = [
    { cx: 3, begin: "0s" },
    { cx: 8, begin: "0.15s" },
    { cx: 13, begin: "0.3s" },
  ];
}
