import { Component, signal } from "@angular/core";
import { HarInput, HarSteps } from "@harjs/angular-ui";

const STEPS = [
  { key: "name", title: "Name" },
  { key: "email", title: "Email" },
  { key: "done", title: "Done" },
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
  imports: [HarInput, HarSteps],
  template: `
    <ng-template #content let-item let-errors="errors">
      @if (item.key === "name") {
        <har-input [value]="form().name" (valueChange)="handleChange({ name: $event })" placeholder="Full name" [validation]="{ text: errors.name }" />
      } @else if (item.key === "email") {
        <har-input [value]="form().email" (valueChange)="handleChange({ email: $event })" placeholder="Work email" [validation]="{ text: errors.email }" />
      } @else {
        <p>Account details are valid.</p>
      }
    </ng-template>
    <har-steps
      [(currentStep)]="step"
      name="docs-steps-validation"
      [steps]="steps"
      [validation]="{ data: form(), rules: rules }"
      [config]="{ locale: 'en' }"
      [content]="content"
    />
  `,
})
export class StepsValidation {
  readonly steps = STEPS;
  readonly rules = RULES;
  readonly step = signal(0);
  readonly form = signal({ name: "", email: "" });

  handleChange(change: { name?: string; email?: string }) {
    this.form.update((form) => ({ ...form, ...change }));
  }
}
