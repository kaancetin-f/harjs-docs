import { Component } from "@angular/core";
import { HarButton, HarCard, HarChip, HarFlex, HarParagraph } from "@harjs/angular-ui";

const features = ["Unlimited projects", "SSO and audit log", "Priority support", "Workspace roles"];

@Component({
  imports: [HarButton, HarCard, HarChip, HarFlex, HarParagraph],
  template: `
    <har-flex flexWrap="wrap" gap="var(--space-16)" width="100%" alignItems="stretch">
      <div style="flex: 1 1 16rem; min-width: 0">
        <har-card title="Starter" color="gray-500">
          <har-flex flexDirection="column" gap="var(--space-16)">
            <har-flex alignItems="baseline" gap="var(--space-8)">
              <span
                style="
                font-size: 1.75rem;
                font-weight: 700;
                letter-spacing: -0.04em;
                color: light-dark(var(--gray-800), var(--gray-200));
              "
              >
                $12
              </span>
              <p harParagraph size="sm" color="gray-500">/ month</p>
            </har-flex>
            <p harParagraph>For small teams getting a design system off the ground.</p>
            <har-flex flexDirection="column" gap="var(--space-8)">
              @for (item of ["3 projects", "Community support", "Basic roles"]; track item) {
                <p harParagraph size="sm">{{ item }}</p>
              }
            </har-flex>
            <button harButton variant="outlined" color="gray" fullWidth>Continue</button>
          </har-flex>
        </har-card>
      </div>
      <div style="flex: 1 1 16rem; min-width: 0">
        <ng-template #actions><har-chip text="Popular" color="blue" variant="filled" size="sm" /></ng-template>
        <har-card title="Studio" color="blue" variant="surface" [actions]="actions">
          <har-flex flexDirection="column" gap="var(--space-16)">
            <har-flex alignItems="baseline" gap="var(--space-8)">
              <span
                style="
                font-size: 1.75rem;
                font-weight: 700;
                letter-spacing: -0.04em;
                color: light-dark(var(--gray-800), var(--gray-200));
              "
              >
                $48
              </span>
              <p harParagraph size="sm" color="gray-500">/ month</p>
            </har-flex>
            <p harParagraph>Everything in Starter, plus the controls a growing product team needs.</p>
            <har-flex flexDirection="column" gap="var(--space-8)">
              @for (item of features; track item) {
                <p harParagraph size="sm">{{ item }}</p>
              }
            </har-flex>
            <button harButton color="primary" fullWidth>Start trial</button>
          </har-flex>
        </har-card>
      </div>
    </har-flex>
  `,
})
export class CardPricing {
  readonly features = features;
}
