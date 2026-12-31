import { Component, signal } from "@angular/core";
import { HarParagraph, HarSteps } from "@harjs/angular-ui";

const STEPS = [
  { key: "account", title: "Account", description: "Your profile details" },
  { key: "company", title: "Company", description: "Name your workspace" },
  { key: "review", title: "Review", description: "Confirm your settings" },
];

const TEXTS: Record<string, string> = {
  account: "Create the workspace owner account.",
  company: "Add the company name and billing profile.",
  review: "Confirm the details, then continue in your app.",
};

@Component({
  imports: [HarParagraph, HarSteps],
  template: `
    <ng-template #content let-item>
      <p harParagraph>{{ texts[item.key] }}</p>
    </ng-template>
    <har-steps
      [(currentStep)]="step"
      name="docs-steps-basic"
      [steps]="steps"
      [config]="{ locale: 'en' }"
      [content]="content"
    />
  `,
})
export class StepsBasic {
  readonly steps = STEPS;
  readonly texts = TEXTS;
  readonly step = signal(1);
}
