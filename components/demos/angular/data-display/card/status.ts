import { Component } from "@angular/core";
import { HarCard, HarChip, HarFlex, HarParagraph } from "@harjs/angular-ui";

const items = [
  {
    status: "primary",
    title: "Deploy queued",
    body: "aurora-web is waiting for the production slot. ETA 4 minutes.",
    chip: { text: "Primary", color: "blue" },
  },
  {
    status: "success",
    title: "Checks passed",
    body: "12 jobs finished. Coverage is 94% and the bundle is within budget.",
    chip: { text: "Success", color: "green" },
  },
  {
    status: "warning",
    title: "Review needed",
    body: "Two API contracts drifted. Merge is blocked until the review lands.",
    chip: { text: "Warning", color: "orange" },
  },
  {
    status: "danger",
    title: "Payment failed",
    body: "INV-2041 was declined. Update the billing method to keep the workspace.",
    chip: { text: "Danger", color: "red" },
  },
] as const;

@Component({
  imports: [HarCard, HarChip, HarFlex, HarParagraph],
  template: `
    <har-flex flexWrap="wrap" gap="var(--space-16)" width="100%">
      @for (item of items; track item.status) {
        <div style="flex: 1 1 16rem; min-width: 0">
          <har-card [title]="item.title" [status]="item.status">
            <har-flex flexDirection="column" gap="var(--space-12)">
              <p harParagraph>{{ item.body }}</p>
              <har-chip [text]="item.chip.text" [color]="item.chip.color" variant="surface" size="sm" />
            </har-flex>
          </har-card>
        </div>
      }
    </har-flex>
  `,
})
export class CardStatus {
  readonly items = items;
}
