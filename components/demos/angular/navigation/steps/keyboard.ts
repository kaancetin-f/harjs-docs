import { Component, signal } from "@angular/core";
import { HarParagraph, HarSteps } from "@harjs/angular-ui";

const STEPS = [
  { key: "start", title: "Start" },
  { key: "current", title: "Current" },
  { key: "later", title: "Later" },
];

const TEXTS: Record<string, string> = {
  start: "Tab to a completed step and press Enter or Space to go back.",
  current: 'The current step has aria-current="step".',
  later: "Without validation, future steps stay reachable from the track.",
};

@Component({
  imports: [HarParagraph, HarSteps],
  template: `
    <ng-template #content let-item>
      <p harParagraph>{{ texts[item.key] }}</p>
    </ng-template>
    <har-steps
      [(currentStep)]="step"
      name="docs-steps-keyboard"
      [steps]="steps"
      [config]="{ locale: 'en' }"
      [content]="content"
    />
  `,
})
export class StepsKeyboard {
  readonly steps = STEPS;
  readonly texts = TEXTS;
  readonly step = signal(1);
}
