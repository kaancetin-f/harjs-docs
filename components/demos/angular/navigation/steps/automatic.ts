import { Component, signal } from "@angular/core";
import { HarButton, HarFlex, HarParagraph, HarSteps } from "@harjs/angular-ui";

const STEPS = [
  { key: "sync", title: "Sync" },
  { key: "map", title: "Map" },
  { key: "done", title: "Done" },
];

const TEXTS: Record<string, string> = {
  sync: "The parent owns this step. The track is not clickable.",
  map: "Advance with the buttons below the stepper.",
  done: "No Back/Next inside Steps when automatic.",
};

@Component({
  imports: [HarButton, HarFlex, HarParagraph, HarSteps],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="100%">
      <ng-template #content let-item>
        <p harParagraph>{{ texts[item.key] }}</p>
      </ng-template>
      <har-steps
        [(currentStep)]="step"
        name="docs-steps-automatic"
        [steps]="steps"
        [config]="{ locale: 'en', isAutomatic: true }"
        [content]="content"
      />
      <har-flex gap="var(--space-8)">
        <button harButton variant="outlined" color="gray" [disabled]="step() === 0" (click)="step.set(step() - 1)">
          Previous
        </button>
        <button harButton color="primary" [disabled]="step() === steps.length - 1" (click)="step.set(step() + 1)">
          Continue
        </button>
      </har-flex>
    </har-flex>
  `,
})
export class StepsAutomatic {
  readonly steps = STEPS;
  readonly texts = TEXTS;
  readonly step = signal(0);
}
