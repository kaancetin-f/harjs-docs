import { afterNextRender, Component, signal } from "@angular/core";
import { HarButton, HarChip, HarFlex, HarPaper, HarParagraph, HarTour } from "@harjs/angular-ui";

const STORAGE_KEY = "har-tour::docs-angular-tour-once";

const STEPS = [
  {
    target: "#tour-angular-once-menu",
    title: "Sidebar",
    description: "This run is stored in localStorage. Reload will not reopen it until you reset.",
  },
  {
    target: "#tour-angular-once-save",
    title: "Save",
    description: "Skip or Finish writes the seen flag. Use Reset seen to play it again.",
  },
];

@Component({
  imports: [HarButton, HarChip, HarFlex, HarPaper, HarParagraph, HarTour],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="100%">
      <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-8)">
        <button harButton color="primary" (click)="handleStart()">Start once</button>
        <button harButton variant="outlined" color="gray" (click)="handleReset()">Reset seen</button>
        <har-chip [text]="seen() ? 'Seen' : 'Not seen'" [color]="seen() ? 'green' : 'gray'" size="sm" />
      </har-flex>
      <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-12)">
        <span id="tour-angular-once-menu"><har-chip text="Menu" color="orange" variant="surface" size="sm" /></span>
        <span id="tour-angular-once-save"><button harButton color="primary" size="sm">Save</button></span>
      </har-flex>
      <section harPaper>
        <p harParagraph>
          Pass
          <code>name</code>
          so Skip and Finish persist.
          <code>config.once</code>
          defaults to true for uncontrolled auto-start.
        </p>
      </section>
      <har-tour
        [(currentStep)]="step"
        [(open)]="open"
        name="docs-angular-tour-once"
        [steps]="steps"
        [config]="{ locale: 'en', once: true }"
        (skip)="seen.set(true)"
        (finish)="seen.set(true)"
      />
    </har-flex>
  `,
})
export class TourOnce {
  readonly steps = STEPS;
  readonly open = signal(false);
  readonly step = signal(0);
  readonly seen = signal(false);

  constructor() {
    afterNextRender(() => {
      this.seen.set(localStorage.getItem(STORAGE_KEY) === "1");
    });
  }

  handleStart() {
    this.step.set(0);
    this.open.set(true);
  }

  handleReset() {
    localStorage.removeItem(STORAGE_KEY);
    this.seen.set(false);
  }
}
