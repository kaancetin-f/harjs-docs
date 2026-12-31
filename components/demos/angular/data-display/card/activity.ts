import { Component } from "@angular/core";
import { HarCard, HarChip, HarDivider, HarFlex, HarParagraph } from "@harjs/angular-ui";

const events = [
  { title: "Deployed aurora-web", meta: "Ada · 12 min ago", chip: { text: "Ship", color: "green" as const } },
  { title: "Opened pull request #418", meta: "Grace · 1h ago", chip: { text: "Review", color: "blue" as const } },
  { title: "Updated billing method", meta: "Alan · Yesterday", chip: { text: "Billing", color: "orange" as const } },
];

@Component({
  imports: [HarCard, HarChip, HarDivider, HarFlex, HarParagraph],
  template: `
    <ng-template #actions><har-chip text="Live" color="green" variant="surface" size="sm" /></ng-template>
    <har-card title="Activity" [actions]="actions">
      <har-flex flexDirection="column">
        @for (event of events; track event.title; let index = $index) {
          <div>
            @if (index > 0) {
              <har-divider [config]="{ margin: '0.75rem 0' }" />
            }
            <har-flex alignItems="center" justifyContent="space-between" gap="var(--space-12)">
              <har-flex flexDirection="column" gap="var(--space-2)" [flexGrow]="1">
                <span style="font-weight: 600; color: light-dark(var(--gray-800), var(--gray-200)); line-height: 1.35">
                  {{ event.title }}
                </span>
                <p harParagraph size="sm" color="gray-500">{{ event.meta }}</p>
              </har-flex>
              <har-chip [text]="event.chip.text" [color]="event.chip.color" variant="outlined" size="sm" />
            </har-flex>
          </div>
        }
      </har-flex>
    </har-card>
  `,
})
export class CardActivity {
  readonly events = events;
}
