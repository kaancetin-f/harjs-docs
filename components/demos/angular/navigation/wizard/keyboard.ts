import { Component, signal } from "@angular/core";
import { HarParagraph, HarWizard } from "@harjs/angular-ui";

const STEPS = [
  { key: "start", title: "Start" },
  { key: "current", title: "Current" },
  { key: "later", title: "Later" },
];

const TEXTS: Record<string, string> = {
  start: "Completed steps are buttons. Enter or Space goes back.",
  current: 'The current item has aria-current="step".',
  later: "Without validation, future steps stay reachable from the sidebar.",
};

@Component({
  imports: [HarParagraph, HarWizard],
  template: `
    <ng-template #content let-item>
      <p harParagraph>{{ texts[item.key] }}</p>
    </ng-template>
    <har-wizard
      [(currentStep)]="step"
      name="docs-wizard-keyboard"
      title="Keyboard"
      description="Tab the sidebar, then Enter or Space."
      [steps]="steps"
      [config]="{ locale: 'en' }"
      [content]="content"
    />
  `,
})
export class WizardKeyboard {
  readonly steps = STEPS;
  readonly texts = TEXTS;
  readonly step = signal(1);
}
