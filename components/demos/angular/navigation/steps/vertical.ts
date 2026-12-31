import { Component, signal } from "@angular/core";
import { HarParagraph, HarSteps } from "@harjs/angular-ui";

const STEPS = [
  { key: "account", title: "Account" },
  { key: "company", title: "Company" },
  { key: "review", title: "Review" },
];

const TEXTS: Record<string, string> = {
  account: "The track sits on the left. Completed steps show a green check.",
  company: "The current step is a numbered badge. Pass theme to change the colors.",
  review: "Below 640px the track stacks above the panel.",
};

@Component({
  imports: [HarParagraph, HarSteps],
  template: `
    <ng-template #content let-item>
      <p harParagraph>{{ texts[item.key] }}</p>
    </ng-template>
    <har-steps
      [(currentStep)]="step"
      name="docs-steps-vertical"
      variant="vertical"
      [steps]="steps"
      [config]="{ locale: 'en' }"
      [content]="content"
    />
  `,
})
export class StepsVertical {
  readonly steps = STEPS;
  readonly texts = TEXTS;
  readonly step = signal(1);
}
