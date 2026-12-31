import { Component, signal } from "@angular/core";
import { HarParagraph, HarSteps } from "@harjs/angular-ui";

const STEPS = [
  { key: "one", title: "Details" },
  { key: "two", title: "Confirm" },
];

const TEXTS: Record<string, string> = {
  one: "Custom labels override the locale strings.",
  two: "Locale still drives the screen-reader status text.",
};

@Component({
  imports: [HarParagraph, HarSteps],
  template: `
    <ng-template #content let-item>
      <p harParagraph>{{ texts[item.key] }}</p>
    </ng-template>
    <har-steps
      [(currentStep)]="step"
      name="docs-steps-locale"
      [labels]="{ back: 'Previous', next: 'Continue', step: 'Stage' }"
      [steps]="steps"
      [config]="{ locale: 'en' }"
      [content]="content"
    />
  `,
})
export class StepsLocale {
  readonly steps = STEPS;
  readonly texts = TEXTS;
  readonly step = signal(0);
}
