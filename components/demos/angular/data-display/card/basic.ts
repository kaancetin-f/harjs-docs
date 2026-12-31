import { Component } from "@angular/core";
import { HarButton, HarCard, HarChip, HarFlex, HarParagraph } from "@harjs/angular-ui";

@Component({
  imports: [HarButton, HarCard, HarChip, HarFlex, HarParagraph],
  template: `
    <ng-template #actions><button harButton variant="borderless" color="primary" size="sm">Open</button></ng-template>
    <har-card title="Aurora Release" [actions]="actions">
      <har-flex flexDirection="column" gap="var(--space-12)">
        <p harParagraph>
          Sprint 24 is on track. Design is signed off, API review is in progress, and docs are catching up.
        </p>
        <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-8)">
          <har-chip text="In review" color="blue" variant="surface" size="sm" />
          <har-chip text="8 tasks" color="gray" variant="outlined" size="sm" />
          <har-chip text="Updated 2h ago" color="gray" variant="borderless" size="sm" />
        </har-flex>
      </har-flex>
    </har-card>
  `,
})
export class CardBasic {}
