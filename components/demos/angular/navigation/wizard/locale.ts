import { Component, signal } from "@angular/core";
import { HarParagraph, HarWizard } from "@harjs/angular-ui";

const STEPS = [
  { key: "one", title: "Details" },
  { key: "two", title: "Confirm" },
];

const TEXTS: Record<string, string> = {
  one: "Buttons and status text come from the English locale.",
  two: "Default locale is Turkish when config.locale is omitted.",
};

@Component({
  imports: [HarParagraph, HarWizard],
  template: `
    <ng-template #content let-item>
      <p harParagraph>{{ texts[item.key] }}</p>
    </ng-template>
    <har-wizard
      [(currentStep)]="step"
      name="docs-wizard-locale"
      title="Workspace"
      [steps]="steps"
      [config]="{ locale: 'en' }"
      [content]="content"
    />
  `,
})
export class WizardLocale {
  readonly steps = STEPS;
  readonly texts = TEXTS;
  readonly step = signal(0);
}
