import { Component, signal } from "@angular/core";
import { HarButton, HarChip, HarFlex, HarPaper, HarParagraph, HarTour } from "@harjs/angular-ui";

const STEPS = [
  {
    target: "#tour-angular-scroll-top",
    title: "Above the fold",
    description: "Next targets a control that starts below the visible area.",
    placement: "bottom" as const,
  },
  {
    target: "#tour-angular-scroll-bottom",
    title: "Scrolled into view",
    description: "If the target is outside the viewport, Tour scrolls it into place before highlighting.",
    placement: "top" as const,
  },
];

@Component({
  imports: [HarButton, HarChip, HarFlex, HarPaper, HarParagraph, HarTour],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="100%">
      <button harButton color="primary" style="align-self: flex-start" (click)="handleStart()">
        Start scroll tour
      </button>
      <span id="tour-angular-scroll-top"><har-chip text="Top action" color="purple" variant="surface" size="sm" /></span>
      <div
        style="
        max-height: 160px;
        overflow: auto;
        border: solid var(--stroke-1) light-dark(var(--gray-200), var(--gray-800));
        border-radius: var(--radius-8);
      "
      >
        <div style="height: 280px"></div>
        <div style="display: flex; justify-content: center; padding: var(--space-16)">
          <span id="tour-angular-scroll-bottom">
            <har-chip text="Below the fold" color="pink" variant="filled" size="sm" />
          </span>
        </div>
      </div>
      <section harPaper>
        <p harParagraph>
          The second target sits in a nested overflow sheet. Tour scrolls that container — then the page if needed —
          before measuring the spotlight.
        </p>
      </section>
      <har-tour [(currentStep)]="step" [(open)]="open" [steps]="steps" [config]="{ locale: 'en' }" />
    </har-flex>
  `,
})
export class TourScroll {
  readonly steps = STEPS;
  readonly open = signal(false);
  readonly step = signal(0);

  handleStart() {
    this.step.set(0);
    this.open.set(true);
  }
}
