import { Component, signal } from "@angular/core";
import { HarButton, HarChip, HarFlex, HarPaper, HarParagraph, HarTour } from "@harjs/angular-ui";

const STEPS = [
  {
    target: "#tour-angular-search",
    title: "Search",
    description: "Filter the workspace from here. Shortcuts stay on the trailing chip.",
    placement: "bottom" as const,
  },
  {
    target: "#tour-angular-create",
    title: "Create",
    description: "Start a new record. The tour Next control moves you to the next highlight.",
    placement: "bottom" as const,
  },
  {
    target: "#tour-angular-status",
    title: "Status",
    description: "Live health for the current environment. Finish closes the tour.",
    placement: "left" as const,
  },
];

@Component({
  imports: [HarButton, HarChip, HarFlex, HarPaper, HarParagraph, HarTour],
  template: `
    <har-flex flexDirection="column" gap="var(--space-16)" width="100%">
      <button harButton color="primary" style="align-self: flex-start" (click)="handleStart()">Start tour</button>
      <har-flex flexWrap="wrap" alignItems="center" gap="var(--space-12)">
        <span id="tour-angular-search"><har-chip text="Search ⌘K" color="gray" variant="surface" size="sm" /></span>
        <span id="tour-angular-create"><button harButton color="primary" size="sm">Create</button></span>
        <span id="tour-angular-status"><har-chip text="Healthy" color="green" variant="filled" size="sm" /></span>
      </har-flex>
      <section harPaper title="Workspace">
        <p harParagraph>
          Highlighted controls sit in the toolbar. Previous is hidden on the first step; Finish replaces Next on the
          last step.
        </p>
      </section>
      <har-tour [(currentStep)]="step" [(open)]="open" [steps]="steps" [config]="{ locale: 'en' }" />
    </har-flex>
  `,
})
export class TourBasic {
  readonly steps = STEPS;
  readonly open = signal(false);
  readonly step = signal(0);

  handleStart() {
    this.step.set(0);
    this.open.set(true);
  }
}
