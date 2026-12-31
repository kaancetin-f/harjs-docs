import { Component } from "@angular/core";
import { HarButton, HarCard, HarChip, HarFlex, HarParagraph } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarCard, HarChip, HarFlex, HarParagraph],
  template: `
    <har-flex flexWrap="wrap" gap="var(--space-16)" width="100%">
      <div style="flex: 1 1 20rem; min-width: 0">
        <ng-template #actions>
          <button harButton variant="borderless" color="gray" size="sm">Remind</button>
          <button harButton color="primary" size="sm">Pay</button>
        </ng-template>
        <har-card title="Invoice INV-2041" [actions]="actions">
          <har-flex flexDirection="column" gap="var(--space-12)">
            <p harParagraph>Studio North · due 21 Aug 2026</p>
            <har-flex alignItems="center" justifyContent="space-between" gap="var(--space-12)">
              <span
                style="
                font-size: 1.5rem;
                font-weight: 700;
                letter-spacing: -0.03em;
                color: light-dark(var(--gray-800), var(--gray-200));
              "
              >
                $2,480.00
              </span>
              <har-chip text="Awaiting" color="orange" variant="surface" size="sm" />
            </har-flex>
          </har-flex>
        </har-card>
      </div>
      <div style="flex: 1 1 20rem; min-width: 0">
        <ng-template #actions2><button harButton color="primary" size="sm">Invite</button></ng-template>
        <har-card title="Workspace access" [actions]="actions2">
          <har-flex flexDirection="column" gap="var(--space-12)">
            <p harParagraph>12 members can edit. 3 guests have read-only access to the design files.</p>
            <har-flex flexWrap="wrap" gap="var(--space-8)">
              <har-chip text="Owners · 2" color="blue" variant="surface" size="sm" />
              <har-chip text="Editors · 10" color="gray" variant="outlined" size="sm" />
            </har-flex>
          </har-flex>
        </har-card>
      </div>
    </har-flex>
  `,
})
export class CardActions {}
