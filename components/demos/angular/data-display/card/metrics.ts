import { Component } from "@angular/core";
import { HarCard, HarChip, HarFlex, HarParagraph } from "@harjs/angular-ui";

const metrics = [
  {
    label: "Revenue",
    value: "$48,240",
    hint: "vs last month",
    chip: { text: "+12.4%", color: "green" as const },
  },
  {
    label: "Active users",
    value: "3,812",
    hint: "across 14 workspaces",
    chip: { text: "+6.1%", color: "blue" as const },
  },
  {
    label: "Churn",
    value: "1.8%",
    hint: "30-day rolling",
    chip: { text: "−0.4%", color: "orange" as const },
  },
];

@Component({
  imports: [HarCard, HarChip, HarFlex, HarParagraph],
  template: `
    <har-flex flexWrap="wrap" gap="var(--space-16)" width="100%">
      @for (metric of metrics; track metric.label) {
        <div style="flex: 1 1 12rem; min-width: 0">
          <har-card>
            <har-flex flexDirection="column" gap="var(--space-8)">
              <har-flex alignItems="center" justifyContent="space-between" gap="var(--space-8)">
                <p harParagraph size="sm" color="gray-500">{{ metric.label }}</p>
                <har-chip [text]="metric.chip.text" [color]="metric.chip.color" variant="surface" size="sm" />
              </har-flex>
              <span
                style="
              font-size: 1.75rem;
              font-weight: 700;
              letter-spacing: -0.04em;
              line-height: 1.15;
              color: light-dark(var(--gray-800), var(--gray-200));
            "
              >
                {{ metric.value }}
              </span>
              <p harParagraph size="sm" color="gray-500">{{ metric.hint }}</p>
            </har-flex>
          </har-card>
        </div>
      }
    </har-flex>
  `,
})
export class CardMetrics {
  readonly metrics = metrics;
}
