import { Component, signal } from "@angular/core";
import { HarButton, HarParagraph, HarWizardDrawer } from "@harjs/angular-ui";

const STEPS = [
  { key: "people", title: "People", icon: "Folder" as const },
  { key: "role", title: "Role", icon: "Document" as const },
];

const TEXTS: Record<string, string> = {
  people: "Pass config.freeContent so Drawer padding does not wrap the chrome.",
  role: "Complete resets the uncontrolled index and clears session storage.",
};

@Component({
  imports: [HarButton, HarParagraph, HarWizardDrawer],
  template: `
    <button harButton variant="outlined" color="primary" (click)="open.set(true)">Open wizard</button>
    <ng-template #content let-item>
      <p harParagraph>{{ texts[item.key] }}</p>
    </ng-template>
    <har-wizard-drawer
      [(currentStep)]="step"
      [(open)]="open"
      name="docs-wizard-drawer"
      title="Invite team"
      description="Sidebar stacks above the panel on small screens."
      size="4xl"
      [steps]="steps"
      [config]="{ locale: 'en', freeContent: true }"
      (completed)="handleCompleted()"
      [content]="content"
    />
  `,
})
export class WizardDrawer {
  readonly steps = STEPS;
  readonly texts = TEXTS;
  readonly open = signal(false);
  readonly step = signal(0);

  handleCompleted() {
    this.step.set(0);
    this.open.set(false);
  }
}
