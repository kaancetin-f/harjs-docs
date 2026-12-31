import { Component, signal } from "@angular/core";
import { HarInput, HarParagraph, HarWizard } from "@harjs/angular-ui";

const STEPS = [
  { key: "name", title: "Name", icon: "Folder" as const },
  { key: "email", title: "Email", icon: "Document" as const },
  { key: "done", title: "Review", icon: "CheckCircle" as const },
];

const RULES = [
  { key: "name" as const, step: 1, shape: [{ type: "required" as const, message: "Name is required." }] },
  {
    key: "email" as const,
    step: 2,
    shape: [
      { type: "required" as const, message: "Email is required." },
      { type: "email" as const, message: "Enter a valid email." },
    ],
  },
];

@Component({
  imports: [HarInput, HarParagraph, HarWizard],
  template: `
    <ng-template #content let-item let-errors="errors">
      @if (item.key === "name") {
        <har-input [value]="form().name" (valueChange)="handleChange({ name: $event })" placeholder="Full name" [validation]="{ text: errors.name }" />
      } @else if (item.key === "email") {
        <har-input [value]="form().email" (valueChange)="handleChange({ email: $event })" placeholder="Work email" [validation]="{ text: errors.email }" />
      } @else {
        <p harParagraph>Account details are valid. Complete finishes the flow.</p>
      }
    </ng-template>
    <har-wizard
      [(currentStep)]="step"
      name="docs-wizard-validation"
      title="Create account"
      description="Each step must be valid before Next."
      [steps]="steps"
      [validation]="{ data: form(), rules: rules }"
      [config]="{ locale: 'en' }"
      [content]="content"
    />
  `,
})
export class WizardValidation {
  readonly steps = STEPS;
  readonly rules = RULES;
  readonly step = signal(0);
  readonly form = signal({ name: "", email: "" });

  handleChange(change: { name?: string; email?: string }) {
    this.form.update((form) => ({ ...form, ...change }));
  }
}
