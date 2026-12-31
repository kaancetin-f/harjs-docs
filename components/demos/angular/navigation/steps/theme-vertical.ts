import { Component, signal } from "@angular/core";
import { HarParagraph, HarSteps } from "@harjs/angular-ui";

const STEPS = [
  { key: "plan", title: "Plan" },
  { key: "build", title: "Build" },
  { key: "ship", title: "Ship" },
];

const TEXTS: Record<string, string> = {
  plan: "Token names such as purple map to var(--purple-500).",
  build: "Raw CSS values also work: var(--cyan-500) or #7c3aed.",
  ship: "Current, completed, and pending each have their own color.",
};

@Component({
  imports: [HarParagraph, HarSteps],
  template: `
    <ng-template #content let-item>
      <p harParagraph>{{ texts[item.key] }}</p>
    </ng-template>
    <har-steps
      [(currentStep)]="step"
      name="docs-steps-theme-vertical"
      variant="vertical"
      [steps]="steps"
      [config]="{ locale: 'en', theme: { current: 'purple', completed: 'teal', pending: 'gray' } }"
      [content]="content"
    />
  `,
})
export class StepsThemeVertical {
  readonly steps = STEPS;
  readonly texts = TEXTS;
  readonly step = signal(1);
}
