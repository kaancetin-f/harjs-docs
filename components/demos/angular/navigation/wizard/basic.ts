import { Component, signal } from "@angular/core";
import { HarParagraph, HarWizard } from "@harjs/angular-ui";

const STEPS = [
  { key: "account", title: "Account", icon: "Folder" as const },
  { key: "company", title: "Company", icon: "Document" as const },
  { key: "done", title: "Review", icon: "CheckCircle" as const },
];

const TEXTS: Record<string, string> = {
  account: "The sidebar is the flow name. This header is the current step.",
  company: "Completed steps in the sidebar are clickable. Future steps stay locked when validation is on.",
  done: "Complete clears session storage and resets an uncontrolled wizard.",
};

@Component({
  imports: [HarParagraph, HarWizard],
  template: `
    <ng-template #content let-item>
      <p harParagraph>{{ texts[item.key] }}</p>
    </ng-template>
    <har-wizard
      [(currentStep)]="step"
      name="docs-wizard-basic"
      title="Onboarding"
      description="Create the workspace, then invite the team."
      [steps]="steps"
      [config]="{ locale: 'en' }"
      [content]="content"
    />
  `,
})
export class WizardBasic {
  readonly steps = STEPS;
  readonly texts = TEXTS;
  readonly step = signal(0);
}
