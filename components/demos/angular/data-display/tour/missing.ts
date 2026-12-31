import { Component, signal } from "@angular/core";
import { HarButton, HarChip, HarFlex, HarPaper, HarParagraph, HarTour } from "@harjs/angular-ui";

const STEPS = [
  {
    target: "#tour-angular-missing-found",
    title: "Known target",
    description: "This step resolves. Next points at a selector that is not in the DOM.",
  },
  {
    target: "#tour-angular-missing-absent",
    title: "Missing target",
    description: "The selector does not match. The overlay stays up and the panel is centered.",
  },
  {
    target: "#tour-angular-missing-again",
    title: "Back on track",
    description: "A missing target must not crash the tour. Finish still closes it.",
  },
];

@Component({
  imports: [HarButton, HarChip, HarFlex, HarPaper, HarParagraph, HarTour],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="100%">
      <button harButton color="primary" style="align-self: flex-start" (click)="handleStart()">
        Start with a missing step
      </button>
      <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-12)">
        <span id="tour-angular-missing-found"><har-chip text="Present" color="blue" variant="surface" size="sm" /></span>
        <span id="tour-angular-missing-again">
          <har-chip text="Also present" color="teal" variant="surface" size="sm" />
        </span>
      </har-flex>
      <section harPaper>
        <p harParagraph>
          Step 2 uses <code>#tour-angular-missing-absent</code>, which is never rendered. The panel falls back to the viewport center.
        </p>
      </section>
      <har-tour [(currentStep)]="step" [(open)]="open" [steps]="steps" [config]="{ locale: 'en' }" />
    </har-flex>
  `,
})
export class TourMissing {
  readonly steps = STEPS;
  readonly open = signal(false);
  readonly step = signal(0);

  handleStart() {
    this.step.set(0);
    this.open.set(true);
  }
}
