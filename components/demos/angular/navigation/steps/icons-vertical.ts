import { Component, signal } from "@angular/core";
import { HarParagraph, HarSteps } from "@harjs/angular-ui";

const STEPS = [
  { key: "account", title: "Account", icon: "Folder" as const },
  { key: "company", title: "Company", icon: "Document" as const },
  { key: "payment", title: "Payment", icon: "CreditCard" as const },
];

const TEXTS: Record<string, string> = {
  account: "Pending and current badges show the step icon.",
  company: "Completed badges keep the check.",
  payment: "The same icon name works in horizontal and vertical tracks.",
};

@Component({
  imports: [HarParagraph, HarSteps],
  template: `
    <ng-template #content let-item>
      <p harParagraph>{{ texts[item.key] }}</p>
    </ng-template>
    <har-steps
      [(currentStep)]="step"
      name="docs-steps-icons-vertical"
      variant="vertical"
      [steps]="steps"
      [config]="{ locale: 'en' }"
      [content]="content"
    />
  `,
})
export class StepsIconsVertical {
  readonly steps = STEPS;
  readonly texts = TEXTS;
  readonly step = signal(1);
}
